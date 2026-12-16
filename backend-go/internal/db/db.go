package db

import (
	"fmt"
	"time"

	"english-teleprompter/backend-go/internal/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

// Connect opens a GORM PostgreSQL connection (Neon-friendly pool settings) and runs AutoMigrate.
func Connect(dsn string) (*gorm.DB, error) {
	gdb, err := gorm.Open(postgres.Open(dsn), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Warn),
	})
	if err != nil {
		return nil, fmt.Errorf("open postgres: %w", err)
	}

	sqlDB, err := gdb.DB()
	if err != nil {
		return nil, fmt.Errorf("sql db handle: %w", err)
	}
	// Serverless Neon PostgreSQL friendly pool limits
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
