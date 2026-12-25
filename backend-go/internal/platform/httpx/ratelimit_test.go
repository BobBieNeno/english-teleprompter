package httpx

import (
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestRateLimiterBlocksOverLimitAndResets(t *testing.T) {
	rl := NewRateLimiter(2, 60*time.Millisecond)
	handler := rl.Middleware(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	makeReq := func(ip string) int {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/auth/login", nil)
		req.Header.Set("X-Forwarded-For", ip+", 10.0.0.1")
		rec := httptest.NewRecorder()
		handler(rec, req)
		return rec.Code
	}

	if code := makeReq("203.0.113.10"); code != http.StatusOK {
		t.Fatalf("req 1 expected 200, got %d", code)
	}
	if code := makeReq("203.0.113.10"); code != http.StatusOK {
		t.Fatalf("req 2 expected 200, got %d", code)
	}
	if code := makeReq("203.0.113.10"); code != http.StatusTooManyRequests {
		t.Fatalf("req 3 expected 429, got %d", code)
	}
	// Different IP is unaffected
	if code := makeReq("203.0.113.11"); code != http.StatusOK {
		t.Fatalf("other IP expected 200, got %d", code)
	}

	time.Sleep(70 * time.Millisecond)
	if code := makeReq("203.0.113.10"); code != http.StatusOK {
		t.Fatalf("after window reset expected 200, got %d", code)
	}
}
