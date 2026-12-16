package handler

import (
	"encoding/json"
	"errors"
	"net/http"
	"regexp"
	"strings"

	"english-teleprompter/backend-go/internal/auth"
	"english-teleprompter/backend-go/internal/models"

	"gorm.io/gorm"
)

var usernameRe = regexp.MustCompile(`^[a-zA-Z0-9_.\-]{3,32}$`)

type Handler struct {
	db   *gorm.DB
	auth *auth.Service
}

func New(db *gorm.DB, authSvc *auth.Service) *Handler {
	return &Handler{db: db, auth: authSvc}
}

func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func writeErr(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func (h *Handler) Healthz(w http.ResponseWriter, r *http.Request) {
	sqlDB, err := h.db.DB()
	if err != nil || sqlDB.Ping() != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status": "db_unreachable"})
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

type authRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

func (h *Handler) Register(w http.ResponseWriter, r *http.Request) {
	var req authRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16)).Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json body")
		return
	}
	username := strings.ToLower(strings.TrimSpace(req.Username))
	if !usernameRe.MatchString(username) {
		writeErr(w, http.StatusBadRequest, "username must be 3-32 chars (a-z, 0-9, _, ., -)")
		return
	}
	if len(req.Password) < 6 || len(req.Password) > 72 {
		writeErr(w, http.StatusBadRequest, "password must be 6-72 characters")
		return
	}

	hash, err := auth.HashPassword(req.Password)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to hash password")
		return
	}

	user := models.User{Username: username, PasswordHash: hash}
	if err := h.db.Create(&user).Error; err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "duplicate") ||
			strings.Contains(strings.ToLower(err.Error()), "unique") {
			writeErr(w, http.StatusConflict, "username already exists")
			return
		}
		writeErr(w, http.StatusInternalServerError, "failed to create user")
		return
	}

	token, err := h.auth.GenerateToken(user.ID, user.Username)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to sign token")
		return
	}
	writeJSON(w, http.StatusCreated, map[string]any{"token": token, "user": user})
}

func (h *Handler) Login(w http.ResponseWriter, r *http.Request) {
	var req authRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16)).Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json body")
		return
	}
	username := strings.ToLower(strings.TrimSpace(req.Username))

	var user models.User
	if err := h.db.Where("username = ?", username).First(&user).Error; err != nil {
		writeErr(w, http.StatusUnauthorized, "invalid username or password")
		return
	}
	if !auth.CheckPassword(user.PasswordHash, req.Password) {
		writeErr(w, http.StatusUnauthorized, "invalid username or password")
		return
	}

	token, err := h.auth.GenerateToken(user.ID, user.Username)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to sign token")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"token": token, "user": user})
}

func (h *Handler) Me(w http.ResponseWriter, r *http.Request) {
	claims, ok := auth.ClaimsFromContext(r.Context())
	if !ok {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	var user models.User
	if err := h.db.First(&user, claims.UserID).Error; err != nil {
		writeErr(w, http.StatusNotFound, "user not found")
		return
	}
	writeJSON(w, http.StatusOK, user)
}

func (h *Handler) GetStudyPlan(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var plan models.StudyPlan
	err := h.db.Where("user_id = ?", claims.UserID).First(&plan).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		writeJSON(w, http.StatusOK, map[string]any{
			"startDate":        "",
			"completedLessons": map[string]any{},
			"taskChecks":       map[string]any{},
			"missedDates":      []string{},
		})
		return
	}
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to load study plan")
		return
	}
	writeJSON(w, http.StatusOK, plan)
}

type studyPlanPayload struct {
	StartDate        string          `json:"startDate"`
	CompletedLessons json.RawMessage `json:"completedLessons"`
	TaskChecks       json.RawMessage `json:"taskChecks"`
	MissedDates      json.RawMessage `json:"missedDates"`
}

func defaultJSON(raw json.RawMessage, fallback string) json.RawMessage {
	if len(raw) == 0 || string(raw) == "null" {
		return json.RawMessage(fallback)
	}
	return raw
}

func (h *Handler) SaveStudyPlan(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var req studyPlanPayload
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json body")
		return
	}

	var plan models.StudyPlan
	err := h.db.Where("user_id = ?", claims.UserID).First(&plan).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		plan = models.StudyPlan{UserID: claims.UserID}
	} else if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to load study plan")
		return
	}

	plan.StartDate = req.StartDate
	plan.CompletedLessons = defaultJSON(req.CompletedLessons, "{}")
	plan.TaskChecks = defaultJSON(req.TaskChecks, "{}")
	plan.MissedDates = defaultJSON(req.MissedDates, "[]")

	if err := h.db.Save(&plan).Error; err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to save study plan")
		return
	}
	writeJSON(w, http.StatusOK, plan)
}

func (h *Handler) GetProgress(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var prog models.UserProgress
	err := h.db.Where("user_id = ?", claims.UserID).First(&prog).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		writeJSON(w, http.StatusOK, map[string]any{
			"savedWords": []any{},
			"srs":        map[string]any{},
			"stats":      map[string]any{},
			"bestScores": map[string]any{},
		})
		return
	}
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to load progress")
		return
	}
	writeJSON(w, http.StatusOK, prog)
}

type progressPayload struct {
	SavedWords json.RawMessage `json:"savedWords"`
	SRSState   json.RawMessage `json:"srs"`
	StudyStats json.RawMessage `json:"stats"`
	BestScores json.RawMessage `json:"bestScores"`
}

func (h *Handler) SaveProgress(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var req progressPayload
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 2<<20)).Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid json body")
		return
	}

	var prog models.UserProgress
	err := h.db.Where("user_id = ?", claims.UserID).First(&prog).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		prog = models.UserProgress{UserID: claims.UserID}
	} else if err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to load progress")
		return
	}

	prog.SavedWords = defaultJSON(req.SavedWords, "[]")
	prog.SRSState = defaultJSON(req.SRSState, "{}")
	prog.StudyStats = defaultJSON(req.StudyStats, "{}")
	prog.BestScores = defaultJSON(req.BestScores, "{}")

	if err := h.db.Save(&prog).Error; err != nil {
		writeErr(w, http.StatusInternalServerError, "failed to save progress")
		return
	}
	writeJSON(w, http.StatusOK, prog)
}
