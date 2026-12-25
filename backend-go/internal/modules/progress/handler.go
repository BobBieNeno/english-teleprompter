package progress

import (
	"encoding/json"
	"errors"
	"net/http"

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
	prog, err := h.repo.FindByUserID(claims.UserID)
	if errors.Is(err, gorm.ErrRecordNotFound) {
		httpx.WriteJSON(w, http.StatusOK, map[string]any{
			"savedWords":    []any{},
			"srs":           map[string]any{},
			"stats":         map[string]any{},
			"bestScores":    map[string]any{},
			"vocabMastered": map[string]any{},
		})
		return
	}
	if err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to load progress")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, prog)
}

type savePayload struct {
	SavedWords    json.RawMessage `json:"savedWords"`
	SRSState      json.RawMessage `json:"srs"`
	StudyStats    json.RawMessage `json:"stats"`
	BestScores    json.RawMessage `json:"bestScores"`
	VocabMastered json.RawMessage `json:"vocabMastered"`
}

func (h *Handler) Save(w http.ResponseWriter, r *http.Request) {
	claims, _ := auth.ClaimsFromContext(r.Context())
	var req savePayload
	if err := httpx.DecodeJSON(w, r, 2<<20, &req); err != nil {
		httpx.WriteError(w, http.StatusBadRequest, "invalid json body")
		return
	}

	prog := models.UserProgress{
		UserID:        claims.UserID,
		SavedWords:    httpx.DefaultJSON(req.SavedWords, "[]"),
		SRSState:      httpx.DefaultJSON(req.SRSState, "{}"),
		StudyStats:    httpx.DefaultJSON(req.StudyStats, "{}"),
		BestScores:    httpx.DefaultJSON(req.BestScores, "{}"),
		VocabMastered: httpx.DefaultJSON(req.VocabMastered, "{}"),
	}
	if err := h.repo.Upsert(&prog); err != nil {
		httpx.WriteError(w, http.StatusInternalServerError, "failed to save progress")
		return
	}
	httpx.WriteJSON(w, http.StatusOK, prog)
}
