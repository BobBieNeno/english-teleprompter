package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"english-teleprompter/backend-go/internal/config"
	"english-teleprompter/backend-go/internal/modules/activity"
	"english-teleprompter/backend-go/internal/modules/progress"
	"english-teleprompter/backend-go/internal/modules/studyplan"
	"english-teleprompter/backend-go/internal/modules/user"
	"english-teleprompter/backend-go/internal/platform/auth"
	"english-teleprompter/backend-go/internal/platform/db"
	"english-teleprompter/backend-go/internal/platform/httpx"
)

func mountRoutes(
	mux *http.ServeMux,
	prefix string,
	authSvc *auth.Service,
	authLimiter *httpx.RateLimiter,
	userH *user.Handler,
	planH *studyplan.Handler,
	progH *progress.Handler,
	actH *activity.Handler,
) {
	mux.HandleFunc("POST "+prefix+"/auth/register", authLimiter.Middleware(userH.Register))
	mux.HandleFunc("POST "+prefix+"/auth/login", authLimiter.Middleware(userH.Login))

	protected := http.NewServeMux()
	protected.HandleFunc("GET "+prefix+"/me", userH.Me)
	protected.HandleFunc("GET "+prefix+"/study-plan", planH.Get)
	protected.HandleFunc("PUT "+prefix+"/study-plan", planH.Save)
	protected.HandleFunc("GET "+prefix+"/progress", progH.Get)
	protected.HandleFunc("PUT "+prefix+"/progress", progH.Save)
	protected.HandleFunc("GET "+prefix+"/activity", actH.List)
	protected.HandleFunc("POST "+prefix+"/activity", actH.Create)
	mux.Handle(prefix+"/", authSvc.Middleware(protected))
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
	authLimiter := httpx.NewRateLimiter(15, time.Minute)
	userH := user.NewHandler(user.NewRepository(gdb), authSvc)
	planH := studyplan.NewHandler(studyplan.NewRepository(gdb))
	progH := progress.NewHandler(progress.NewRepository(gdb))
	actH := activity.NewHandler(activity.NewRepository(gdb))

	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		sqlDB, err := gdb.DB()
		if err != nil || sqlDB.Ping() != nil {
			httpx.WriteJSON(w, http.StatusServiceUnavailable, map[string]string{"status": "db_unreachable"})
			return
		}
		httpx.WriteJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})

	// Versioned API (/api/v1/*) + backwards-compatible alias (/api/*)
	mountRoutes(mux, "/api/v1", authSvc, authLimiter, userH, planH, progH, actH)
	mountRoutes(mux, "/api", authSvc, authLimiter, userH, planH, progH, actH)

	srv := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           httpx.CORS(cfg.CORSOrigins, mux),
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
