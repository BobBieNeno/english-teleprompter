package db

import (
	"fmt"
	"time"

	"english-teleprompter/backend-go/internal/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

// Connect opens a GORM PostgreSQL connection tuned for serverless Neon and runs AutoMigrate.
// All lookup columns (users.username, study_plans.user_id, user_progress.user_id) carry
// explicit B-tree Unique Indexes in models.go to prevent sequential scans on Render/Neon.
func Connect(dsn string) (*gorm.DB, error) {
	gdb, err := gorm.Open(postgres.Open(dsn), &gorm.Config{
		Logger:      logger.Default.LogMode(logger.Warn),
		PrepareStmt: true, // Reuse prepared SQL statements to lower CPU overhead on Render
	})
	if err != nil {
		return nil, fmt.Errorf("open postgres: %w", err)
	}

	sqlDB, err := gdb.DB()
	if err != nil {
		return nil, fmt.Errorf("sql db handle: %w", err)
	}
	sqlDB.SetMaxIdleConns(2)
	sqlDB.SetMaxOpenConns(10)
	sqlDB.SetConnMaxLifetime(5 * time.Minute)

	if err := sqlDB.Ping(); err != nil {
		return nil, fmt.Errorf("ping postgres: %w", err)
	}

	if err := gdb.AutoMigrate(
		&models.User{},
		&models.StudyPlan{},
		&models.UserProgress{},
	); err != nil {
		return nil, fmt.Errorf("auto-migrate tables: %w", err)
	}

	return gdb, nil
}
