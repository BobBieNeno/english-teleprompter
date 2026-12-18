package studyplan

import (
	"encoding/json"
	"errors"
	"net/http"
	"strings"

	"english-teleprompter/backend-go/internal/models"
	"english-teleprompter/backend-go/internal/platform/auth"
	"english-teleprompter/backend-go/internal/platform/httpx"

	"gorm.io/gorm"
)

type Handler struct {
	repo *Repository
}

func NewHandler(repo *Repository) *Handler {
	return &Handler{repo: repo}
}

func (h *Handler) Get(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	plan, err := h.repo.FindByUserID(claims.UserID)
	if errors.Is(err, gorm.ErrRecordNotFound) {
		httpx.WriteJSON(w, http.StatusOK, map[string]any{
			"startDate":        "",
			"completedLessons": map[string]any{},
			"taskChecks":       map[string]any{},
			"missedDates":      []string{},
		})
		return
	}
	if err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to load study plan")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, plan)
}

type savePayload struct {
	StartDate        string          `json:"startDate"`
	CompletedLessons json.RawMessage `json:"completedLessons"`
	TaskChecks       json.RawMessage `json:"taskChecks"`
	MissedDates      json.RawMessage `json:"missedDates"`
}

func (h *Handler) Save(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var req savePayload
	if err := httpx.DecodeJSON(w, r, 1<<20, &req); err != nil {
		httpx.WriteError(w, http.StatusBadRequest, "invalid json body")
		return
	}
	startDate := strings.TrimSpace(req.StartDate)
	if len(startDate) > 10 {
		httpx.WriteError(w, http.StatusBadRequest, "startDate must be YYYY-MM-DD (max 10 chars)")
		return
	}

	plan := models.StudyPlan{
		UserID:           claims.UserID,
		StartDate:        startDate,
		CompletedLessons: httpx.DefaultJSON(req.CompletedLessons, "{}"),
		TaskChecks:       httpx.DefaultJSON(req.TaskChecks, "{}"),
		MissedDates:      httpx.DefaultJSON(req.MissedDates, "[]"),
	}
	if err := h.repo.Upsert(&plan); err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to save study plan")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, plan)
}
