package models

import (
	"encoding/json"
	"time"
)

// User represents a learner account using only username + password.
type User struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	Username     string    `gorm:"size:64;uniqueIndex;not null" json:"username"`
	PasswordHash string    `gorm:"size:255;not null" json:"-"`
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
}

// StudyPlan stores the 5-week A1->A2 plan progress and missed-day rollover state per user.
type StudyPlan struct {
	ID               uint            `gorm:"primaryKey" json:"-"`
	UserID           uint            `gorm:"uniqueIndex;not null" json:"userId"`
	User             User            `gorm:"constraint:OnDelete:CASCADE;" json:"-"`
	StartDate        string          `gorm:"size:10;not null;default:''" json:"startDate"`
	CompletedLessons json.RawMessage `gorm:"type:jsonb;not null;default:'{}'" json:"completedLessons"`
	TaskChecks       json.RawMessage `gorm:"type:jsonb;not null;default:'{}'" json:"taskChecks"`
	MissedDates      json.RawMessage `gorm:"type:jsonb;not null;default:'[]'" json:"missedDates"`
	UpdatedAt        time.Time       `json:"updatedAt"`
}

// UserProgress stores vocabulary, SRS 1-3-7 schedule, daily stats, and best quiz scores per user.
type UserProgress struct {
	ID         uint            `gorm:"primaryKey" json:"-"`
	UserID     uint            `gorm:"uniqueIndex;not null" json:"userId"`
	User       User            `gorm:"constraint:OnDelete:CASCADE;" json:"-"`
	SavedWords json.RawMessage `gorm:"type:jsonb;not null;default:'[]'" json:"savedWords"`
	SRSState   json.RawMessage `gorm:"type:jsonb;not null;default:'{}'" json:"srs"`
	StudyStats json.RawMessage `gorm:"type:jsonb;not null;default:'{}'" json:"stats"`
	BestScores json.RawMessage `gorm:"type:jsonb;not null;default:'{}'" json:"bestScores"`
	UpdatedAt  time.Time       `json:"updatedAt"`
}
