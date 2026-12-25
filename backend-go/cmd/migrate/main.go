package main

import (
	"fmt"
	"log"

	"english-teleprompter/backend-go/internal/config"
	"english-teleprompter/backend-go/internal/platform/db"
)

type indexRow struct {
	TableName string `gorm:"column:tablename"`
	IndexName string `gorm:"column:indexname"`
	IndexDef  string `gorm:"column:indexdef"`
}

type colRow struct {
	TableName  string `gorm:"column:table_name"`
	ColumnName string `gorm:"column:column_name"`
	DataType   string `gorm:"column:data_type"`
}

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("config error: %v", err)
	}

	gdb, err := db.Connect(cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("migrate failed: %v", err)
	}
	fmt.Println("OK: GORM AutoMigrate completed on Neon PostgreSQL")

	var cols []colRow
	if err := gdb.Raw(`
		SELECT table_name, column_name, data_type
		FROM information_schema.columns
		WHERE table_schema = 'public'
		  AND table_name IN ('users', 'study_plans', 'user_progresses', 'study_activity_logs')
		ORDER BY table_name, ordinal_position
	`).Scan(&cols).Error; err != nil {
		log.Fatalf("inspect columns failed: %v", err)
	}

	fmt.Println("\n=== COLUMNS ===")
	for _, c := range cols {
		fmt.Printf("%-20s | %-20s | %s\n", c.TableName, c.ColumnName, c.DataType)
	}

	var idxs []indexRow
	if err := gdb.Raw(`
		SELECT tablename, indexname, indexdef
		FROM pg_indexes
		WHERE schemaname = 'public'
		  AND tablename IN ('users', 'study_plans', 'user_progresses', 'study_activity_logs')
		ORDER BY tablename, indexname
	`).Scan(&idxs).Error; err != nil {
		log.Fatalf("inspect indexes failed: %v", err)
	}

	fmt.Println("\n=== INDEXES ===")
	for _, ix := range idxs {
		fmt.Printf("%-20s | %-32s | %s\n", ix.TableName, ix.IndexName, ix.IndexDef)
	}
}
