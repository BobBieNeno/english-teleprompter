package progress

import (
	"time"

	"english-teleprompter/backend-go/internal/models"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type Repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) *Repository {
	return &Repository{db: db}
}

// FindByUserID uses uniqueIndex on user_progress.user_id (Index Scan).
func (r *Repository) FindByUserID(userID uint) (*models.UserProgress, error) {
	var prog models.UserProgress
	if err := r.db.Where("user_id = ?", userID).First(&prog).Error; err != nil {
		return nil, err
	}
	return &prog, nil
}

// Upsert executes a single PostgreSQL INSERT ... ON CONFLICT (user_id) DO UPDATE
// leveraging the uniqueIndex on user_id to halve Render -> Neon DB round-trips.
func (r *Repository) Upsert(prog *models.UserProgress) error {
	prog.UpdatedAt = time.Now()
	return r.db.Clauses(clause.OnConflict{
		Columns: []clause.Column{{Name: "user_id"}},
		DoUpdates: clause.AssignmentColumns([]string{
			"saved_words",
			"srs_state",
			"study_stats",
			"best_scores",
			"vocab_mastered",
			"updated_at",
		}),
	}).Create(prog).Error
}
