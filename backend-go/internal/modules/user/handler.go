package user

import (
	"net/http"
	"regexp"
	"strings"

	"english-teleprompter/backend-go/internal/models"
	"english-teleprompter/backend-go/internal/platform/auth"
	"english-teleprompter/backend-go/internal/platform/httpx"
)

var usernameRe = regexp.MustCompile(`^[a-zA-Z0-9_.\-]{3,32}$`)

type Handler struct {
	repo *Repository
	auth *auth.Service
}

func NewHandler(repo *Repository, authSvc *auth.Service) *Handler {
	return &Handler{repo: repo, auth: authSvc}
}

type authRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

func (h *Handler) Register(w http.ResponseWriter, r *http.Request) {
	var req authRequest
	if err := httpx.DecodeJSON(w, r, 1<<16, &req); err != nil {
		httpx.WriteError(w, http.StatusBadRequest, "invalid json body")
		return
	}
	username := strings.ToLower(strings.TrimSpace(req.Username))
	if !usernameRe.MatchString(username) {
		httpx.WriteError(w, http.StatusBadRequest, "username must be 3-32 chars (a-z, 0-9, _, ., -)")
		return
	}
	if len(req.Password) < 6 || len(req.Password) > 72 {
		httpx.WriteError(w, http.StatusBadRequest, "password must be 6-72 characters")
		return
	}

	hash, err := auth.HashPassword(req.Password)
	if err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to hash password")
		return
	}

	u := models.User{Username: username, PasswordHash: hash}
	if err := h.repo.Create(&u); err != nil {
		lower := strings.ToLower(err.Error())
		if strings.Contains(lower, "duplicate") || strings.Contains(lower, "unique") {
			httpx.WriteError(w, http.StatusConflict, "username already exists")
			return
		}
		httpx.WriteError(w, http.StatusInternalServerError, "failed to create user")
		return
	}

	token, err := h.auth.GenerateToken(u.ID, u.Username)
	if err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to sign token")
		return
	}
	httpx.WriteJSON(w, http.StatusCreated, map[string]any{"token": token, "user": u})
}

func (h *Handler) Login(w http.ResponseWriter, r *http.Request) {
	var req authRequest
	if err := httpx.DecodeJSON(w, r, 1<<16, &req); err != nil {
		httpx.WriteError(w, http.StatusBadRequest, "invalid json body")
		return
	}
	username := strings.ToLower(strings.TrimSpace(req.Username))

	u, err := h.repo.FindByUsername(username)
	if err != nil || !auth.CheckPassword(u.PasswordHash, req.Password) {
		httpx.WriteError(w, http.StatusUnauthorized, "invalid username or password")
		return
	}

	token, err := h.auth.GenerateToken(u.ID, u.Username)
	if err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to sign token")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, map[string]any{"token": token, "user": u})
}

func (h *Handler) Me(w http.ResponseWriter, r *http.Request) {
	claims, ok := auth.ClaimsFromContext(r.Context())
	if !ok {
		httpx.WriteError(w, http.StatusUnauthorized, "unauthorized")
		return
	}
	u, err := h.repo.FindByID(claims.UserID)
	if err != nil {
		httpx.WriteError(w, http.StatusNotFound, "user not found")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, u)
}
