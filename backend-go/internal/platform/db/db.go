package db

import (
	"fmt"
	"time"

	"english-teleprompter/backend-go/internal/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

// Connect opens a GORM PostgreSQL connection tuned for serverless Neon PgBouncer pooler
// and runs AutoMigrate. PreferSimpleProtocol avoids SQLSTATE 0A000 cached-plan errors
// under Neon transaction pooling.
func Connect(dsn string) (*gorm.DB, error) {
	gdb, err := gorm.Open(postgres.New(postgres.Config{
		DSN:                  dsn,
		PreferSimpleProtocol: true, // Required for Neon -pooler (PgBouncer transaction pooling)
	}), &gorm.Config{
		Logger:      logger.Default.LogMode(logger.Warn),
		PrepareStmt: false,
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
		&models.StudyActivityLog{},
	); err != nil {
		return nil, fmt.Errorf("auto-migrate tables: %w", err)
	}

	return gdb, nil
}
