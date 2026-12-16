package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"slices"
	"syscall"
	"time"

	"english-teleprompter/backend-go/internal/auth"
	"english-teleprompter/backend-go/internal/config"
	"english-teleprompter/backend-go/internal/db"
	"english-teleprompter/backend-go/internal/handler"
)

func corsMiddleware(allowed []string, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if origin != "" && (slices.Contains(allowed, "*") || slices.Contains(allowed, origin)) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Vary", "Origin")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("config error: %v", err)
	}

	gdb, err := db.Connect(cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("database error: %v", err)
	}
	log.Println("connected to PostgreSQL and GORM AutoMigrate completed")

	authSvc := auth.NewService(cfg.JWTSecret, cfg.JWTExpiresHours)
	h := handler.New(gdb, authSvc)

	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", h.Healthz)
	mux.HandleFunc("POST /api/auth/register", h.Register)
	mux.HandleFunc("POST /api/auth/login", h.Login)

	protected := http.NewServeMux()
	protected.HandleFunc("GET /api/me", h.Me)
	protected.HandleFunc("GET /api/study-plan", h.GetStudyPlan)
	protected.HandleFunc("PUT /api/study-plan", h.SaveStudyPlan)
	protected.HandleFunc("GET /api/progress", h.GetProgress)
	protected.HandleFunc("PUT /api/progress", h.SaveProgress)
	mux.Handle("/api/", authSvc.Middleware(protected))

	srv := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           corsMiddleware(cfg.CORSOrigins, mux),
		ReadHeaderTimeout: 10 * time.Second,
	}

	go func() {
		log.Printf("backend-go listening on :%s", cfg.Port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("server error: %v", err)
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)
	<-stop

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = srv.Shutdown(ctx)
	log.Println("server stopped cleanly")
}
