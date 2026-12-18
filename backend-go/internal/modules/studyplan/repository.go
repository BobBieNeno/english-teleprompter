package studyplan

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

// FindByUserID uses uniqueIndex on study_plans.user_id (Index Scan).
func (r *Repository) FindByUserID(userID uint) (*models.StudyPlan, error) {
	var plan models.StudyPlan
	if err := r.db.Where("user_id = ?", userID).First(&plan).Error; err != nil {
		return nil, err
	}
	return &plan, nil
}

// Upsert executes a single PostgreSQL INSERT ... ON CONFLICT (user_id) DO UPDATE
// leveraging the uniqueIndex on user_id to halve Render -> Neon DB round-trips.
func (r *Repository) Upsert(plan *models.StudyPlan) error {
	plan.UpdatedAt = time.Now()
	return r.db.Clauses(clause.OnConflict{
		Columns: []clause.Column{{Name: "user_id"}},
		DoUpdates: clause.AssignmentColumns([]string{
			"start_date",
			"completed_lessons",
			"task_checks",
			"missed_dates",
			"updated_at",
		}),
	}).Create(plan).Error
}
