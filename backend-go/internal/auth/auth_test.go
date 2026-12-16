package auth

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestPasswordHashAndCheck(t *testing.T) {
	hash, err := HashPassword("my-secret-pass")
	if err != nil {
		t.Fatalf("HashPassword failed: %v", err)
	}
	if !CheckPassword(hash, "my-secret-pass") {
		t.Fatal("expected CheckPassword to succeed for matching password")
	}
	if CheckPassword(hash, "wrong-pass") {
		t.Fatal("expected CheckPassword to fail for wrong password")
	}
}

func TestJWTAndMiddleware(t *testing.T) {
	svc := NewService("super-secret-test-key-1234567890", 24)
	tok, err := svc.GenerateToken(42, "learner1")
	if err != nil {
		t.Fatalf("GenerateToken failed: %v", err)
	}

	claims, err := svc.ParseToken(tok)
	if err != nil {
		t.Fatalf("ParseToken failed: %v", err)
	}
	if claims.UserID != 42 || claims.Username != "learner1" {
		t.Fatalf("unexpected claims: %+v", claims)
	}

	// Valid request passes middleware
	called := false
	handler := svc.Middleware(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		called = true
		c, ok := ClaimsFromContext(r.Context())
		if !ok || c.UserID != 42 {
			t.Fatalf("missing claims in context")
		}
		w.WriteHeader(http.StatusOK)
	}))

	req := httptest.NewRequest(http.MethodGet, "/api/me", nil)
	req.Header.Set("Authorization", "Bearer "+tok)
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)
	if !called || rec.Code != http.StatusOK {
		t.Fatalf("expected 200 OK, got %d (called=%v)", rec.Code, called)
	}

	// Missing token returns 401
	rec2 := httptest.NewRecorder()
	handler.ServeHTTP(rec2, httptest.NewRequest(http.MethodGet, "/api/me", nil))
	if rec2.Code != http.StatusUnauthorized {
		t.Fatalf("expected 401, got %d", rec2.Code)
	}
}
