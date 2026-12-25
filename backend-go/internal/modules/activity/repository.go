package activity

import (
	"english-teleprompter/backend-go/internal/models"

	"gorm.io/gorm"
)

type Repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) *Repository {
	return &Repository{db: db}
}

func (r *Repository) Append(entry *models.StudyActivityLog) error {
	return r.db.Create(entry).Error
}

// ListRecent uses composite index idx_activity_user_created (user_id, created_at DESC)
// for a fast O(log N) Index Scan without sorting full tables on Render/Neon.
func (r *Repository) ListRecent(userID uint, limit int) ([]models.StudyActivityLog, error) {
	if limit <= 0 || limit > 100 {
		limit = 30
	}
	var rows []models.StudyActivityLog
	err := r.db.
		Where("user_id = ?", userID).
		Order("created_at DESC").
		Limit(limit).
		Find(&rows).Error
	return rows, err
}
