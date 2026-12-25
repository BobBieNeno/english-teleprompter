package activity

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"time"

	"english-teleprompter/backend-go/internal/models"
	"english-teleprompter/backend-go/internal/platform/auth"
	"english-teleprompter/backend-go/internal/platform/httpx"
)

var allowedActions = map[string]bool{
	"lesson_complete": true,
	"vocab_mastered":  true,
	"word_saved":      true,
	"quiz_complete":   true,
	"story_complete":  true,
	"login":           true,
}

type Handler struct {
	repo *Repository
}

func NewHandler(repo *Repository) *Handler {
	return &Handler{repo: repo}
}

type logPayload struct {
	Action string          `json:"action"`
	RefID  string          `json:"refId"`
	Meta   json.RawMessage `json:"meta"`
}

func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var req logPayload
	if err := httpx.DecodeJSON(w, r, 1<<15, &req); err != nil {
		httpx.WriteError(w, http.StatusBadRequest, "invalid json body")
		return
	}

	action := strings.TrimSpace(req.Action)
	if !allowedActions[action] {
		httpx.WriteError(w, http.StatusBadRequest, "unsupported activity action")
		return
	}
	refID := strings.TrimSpace(req.RefID)
	if len(refID) > 64 {
		refID = refID[:64]
	}

	entry := models.StudyActivityLog{
		UserID:    claims.UserID,
		Action:    action,
		RefID:     refID,
		Meta:      httpx.DefaultJSON(req.Meta, "{}"),
		CreatedAt: time.Now(),
	}
	if err := h.repo.Append(&entry); err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to record activity")
		return
	}
	httpx.WriteJSON(w, http.StatusCreated, entry)
}

func (h *Handler) List(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	limit := 30
	if raw := strings.TrimSpace(r.URL.Query().Get("limit")); raw != "" {
		if parsed, err := strconv.Atoi(raw); err == nil && parsed > 0 && parsed <= 100 {
			limit = parsed
		}
	}
	rows, err := h.repo.ListRecent(claims.UserID, limit)
	if err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to load activity logs")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, map[string]any{"items": rows})
}
