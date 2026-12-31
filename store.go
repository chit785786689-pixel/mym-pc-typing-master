package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"sync"
)

// ProgressData stores user progress, stars, history, and preferences locally on disk.
type ProgressData struct {
	LessonStars map[string]int    `json:"lessonStars"`
	BestWPM     map[string]int    `json:"bestWpm"`
	History     []SessionRecord   `json:"history"`
	Preferences map[string]string `json:"preferences"`
}

// SessionRecord captures a completed typing practice or speed test session.
type SessionRecord struct {
	ID        string `json:"id"`
	Timestamp int64  `json:"timestamp"`
	Language  string `json:"language"` // "my" or "en"
	Mode      string `json:"mode"`     // "lesson", "timed", "custom", "game"
	Title     string `json:"title"`
	WPM       int    `json:"wpm"`
	CPM       int    `json:"cpm"`
	Accuracy  int    `json:"accuracy"`
	Duration  int    `json:"duration"`
	Stars     int    `json:"stars"`
}

// Store manages thread-safe reading and writing of progress.json.
type Store struct {
	mu   sync.RWMutex
	path string
	data ProgressData
}

func defaultProgressData() ProgressData {
	return ProgressData{
		LessonStars: make(map[string]int),
		BestWPM:     map[string]int{"my": 0, "en": 0},
		History:     make([]SessionRecord, 0),
		Preferences: map[string]string{
			"theme":     "gold",
			"sound":     "on",
			"fingers":   "on",
			"inputMode": "builtin",
			"language":  "my",
		},
	}
}

func NewStore(customPath string) *Store {
	path := customPath
	if path == "" {
		cfgDir, err := os.UserConfigDir()
		if err != nil || cfgDir == "" {
			cfgDir = "."
		}
		path = filepath.Join(cfgDir, "MYM-PC-Typing-Master", "progress.json")
	}

	s := &Store{
		path: path,
		data: defaultProgressData(),
	}
	s.load()
	return s
}

func (s *Store) load() {
	raw, err := os.ReadFile(s.path)
	if err != nil {
		return
	}
	var loaded ProgressData
	if err := json.Unmarshal(raw, &loaded); err != nil {
		return
	}
	if loaded.LessonStars == nil {
		loaded.LessonStars = make(map[string]int)
	}
	if loaded.BestWPM == nil {
		loaded.BestWPM = map[string]int{"my": 0, "en": 0}
	}
	if loaded.History == nil {
		loaded.History = make([]SessionRecord, 0)
	}
	if loaded.Preferences == nil {
		loaded.Preferences = defaultProgressData().Preferences
	}
	s.data = loaded
}

func (s *Store) Get() ProgressData {
	s.mu.RLock()
	defer s.mu.RUnlock()

	cp := ProgressData{
		LessonStars: make(map[string]int, len(s.data.LessonStars)),
		BestWPM:     make(map[string]int, len(s.data.BestWPM)),
		History:     make([]SessionRecord, len(s.data.History)),
		Preferences: make(map[string]string, len(s.data.Preferences)),
	}
	for k, v := range s.data.LessonStars {
		cp.LessonStars[k] = v
	}
	for k, v := range s.data.BestWPM {
		cp.BestWPM[k] = v
	}
	copy(cp.History, s.data.History)
	for k, v := range s.data.Preferences {
		cp.Preferences[k] = v
	}
	return cp
}

func (s *Store) Save(next ProgressData) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	if next.LessonStars == nil {
		next.LessonStars = make(map[string]int)
	}
	if next.BestWPM == nil {
		next.BestWPM = map[string]int{"my": 0, "en": 0}
	}
	if next.History == nil {
		next.History = make([]SessionRecord, 0)
	}
	if len(next.History) > 100 {
		next.History = next.History[len(next.History)-100:]
	}
	if next.Preferences == nil {
		next.Preferences = make(map[string]string)
	}

	s.data = next

	if err := os.MkdirAll(filepath.Dir(s.path), 0o755); err != nil {
		return err
	}
	encoded, err := json.MarshalIndent(s.data, "", "  ")
	if err != nil {
		return err
	}
	tmp := s.path + ".tmp"
	if err := os.WriteFile(tmp, encoded, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, s.path)
}
