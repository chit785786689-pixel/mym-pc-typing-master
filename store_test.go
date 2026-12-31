package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"
)

func TestStoreSaveAndReload(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "progress.json")

	s := NewStore(path)
	data := s.Get()
	data.LessonStars["my-1"] = 3
	data.BestWPM["my"] = 42
	data.BestWPM["en"] = 68
	data.History = append(data.History, SessionRecord{
		ID:       "1",
		Language: "my",
		Mode:     "lesson",
		Title:    "Lesson 1",
		WPM:      42,
		CPM:      210,
		Accuracy: 98,
		Duration: 35,
		Stars:    3,
	})

	if err := s.Save(data); err != nil {
		t.Fatalf("Save failed: %v", err)
	}

	s2 := NewStore(path)
	got := s2.Get()
	if got.LessonStars["my-1"] != 3 {
		t.Fatalf("expected 3 stars, got %d", got.LessonStars["my-1"])
	}
	if got.BestWPM["en"] != 68 {
		t.Fatalf("expected en bestWpm 68, got %d", got.BestWPM["en"])
	}
	if len(got.History) != 1 || got.History[0].WPM != 42 {
		t.Fatalf("unexpected history: %+v", got.History)
	}
}

func TestProgressAPIRoundTrip(t *testing.T) {
	dir := t.TempDir()
	srv := &appServer{
		store:     NewStore(filepath.Join(dir, "progress.json")),
		cancel:    func() {},
		noAutoEnd: true,
	}
	mux := http.NewServeMux()
	srv.registerRoutes(mux)

	payload := ProgressData{
		LessonStars: map[string]int{"en-1": 2},
		BestWPM:     map[string]int{"my": 30, "en": 55},
		History:     []SessionRecord{{ID: "abc", Language: "en", WPM: 55, Accuracy: 96, Stars: 2}},
		Preferences: map[string]string{"theme": "jade"},
	}
	body, _ := json.Marshal(payload)

	postReq := httptest.NewRequest(http.MethodPost, "/api/progress", bytes.NewReader(body))
	postRec := httptest.NewRecorder()
	mux.ServeHTTP(postRec, postReq)
	if postRec.Code != http.StatusOK {
		t.Fatalf("POST /api/progress status = %d", postRec.Code)
	}

	getReq := httptest.NewRequest(http.MethodGet, "/api/progress", nil)
	getRec := httptest.NewRecorder()
	mux.ServeHTTP(getRec, getReq)
	if getRec.Code != http.StatusOK {
		t.Fatalf("GET /api/progress status = %d", getRec.Code)
	}

	var decoded ProgressData
	if err := json.Unmarshal(getRec.Body.Bytes(), &decoded); err != nil {
		t.Fatalf("decode failed: %v", err)
	}
	if decoded.Preferences["theme"] != "jade" || decoded.BestWPM["en"] != 55 {
		t.Fatalf("unexpected decoded payload: %+v", decoded)
	}
}
