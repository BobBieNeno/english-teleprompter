package config

import (
	"bufio"
	"errors"
	"os"
	"strconv"
	"strings"
)

type Config struct {
	Port            string
	DatabaseURL     string
	JWTSecret       string
	JWTExpiresHours int
	CORSOrigins     []string
}

// Load reads .env (if present, without overriding existing env vars) and validates required settings.
func Load() (Config, error) {
	loadDotEnv(".env")

	port := getEnv("PORT", "8080")
	dbURL := strings.TrimSpace(os.Getenv("DATABASE_URL"))
	jwtSecret := strings.TrimSpace(os.Getenv("JWT_SECRET"))
	expHours, err := strconv.Atoi(getEnv("JWT_EXPIRES_HOURS", "168"))
	if err != nil || expHours <= 0 {
		expHours = 168
	}

	rawOrigins := getEnv("CORS_ORIGIN", "http://localhost:5173,https://oxford-teleprompter.pages.dev")
	var origins []string
	for _, o := range strings.Split(rawOrigins, ",") {
		if trimmed := strings.TrimSpace(o); trimmed != "" {
			origins = append(origins, trimmed)
		}
	}

	if dbURL == "" {
		return Config{}, errors.New("DATABASE_URL is required (copy your Neon PostgreSQL connection string into backend-go/.env)")
	}
	if len(jwtSecret) < 16 {
		return Config{}, errors.New("JWT_SECRET must be at least 16 characters")
	}

	return Config{
		Port:            port,
		DatabaseURL:     dbURL,
		JWTSecret:       jwtSecret,
		JWTExpiresHours: expHours,
		CORSOrigins:     origins,
	}, nil
}

func getEnv(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func loadDotEnv(path string) {
	f, err := os.Open(path)
	if err != nil {
		return
	}
	defer f.Close()

	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		k, v, ok := strings.Cut(line, "=")
		if !ok {
			continue
		}
		k = strings.TrimSpace(k)
		v = strings.Trim(strings.TrimSpace(v), `"'`)
		if k != "" && os.Getenv(k) == "" {
			_ = os.Setenv(k, v)
		}
	}
}
