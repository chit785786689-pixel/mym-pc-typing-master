package main

import (
	"context"
	"embed"
	"encoding/json"
	"flag"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"sync"
	"syscall"
	"time"
)

const appVersion = "1.1.0"

//go:embed all:ui
var uiFS embed.FS

type appServer struct {
	store     *Store
	cancel    context.CancelFunc
	noAutoEnd bool

	mu        sync.Mutex
	byeTimer  *time.Timer
}

func (a *appServer) registerRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		a.cancelPendingShutdown()
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"ok":      true,
			"app":     "MYM-PC Typing Master",
			"version": appVersion,
		})
	})

	mux.HandleFunc("/api/ping", func(w http.ResponseWriter, r *http.Request) {
		a.cancelPendingShutdown()
		w.WriteHeader(http.StatusNoContent)
	})

	mux.HandleFunc("/api/bye", func(w http.ResponseWriter, r *http.Request) {
		if !a.noAutoEnd {
			a.scheduleShutdown(2500 * time.Millisecond)
		}
		w.WriteHeader(http.StatusNoContent)
	})

	mux.HandleFunc("/api/progress", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		switch r.Method {
		case http.MethodGet:
			_ = json.NewEncoder(w).Encode(a.store.Get())
		case http.MethodPost:
			var payload ProgressData
			if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 2<<20)).Decode(&payload); err != nil {
				http.Error(w, `{"error":"invalid json"}`, http.StatusBadRequest)
				return
			}
			if err := a.store.Save(payload); err != nil {
				http.Error(w, `{"error":"save failed"}`, http.StatusInternalServerError)
				return
			}
			_ = json.NewEncoder(w).Encode(map[string]bool{"ok": true})
		default:
			http.Error(w, `{"error":"method not allowed"}`, http.StatusMethodNotAllowed)
		}
	})
}

func (a *appServer) cancelPendingShutdown() {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.byeTimer != nil {
		a.byeTimer.Stop()
		a.byeTimer = nil
	}
}

func (a *appServer) scheduleShutdown(delay time.Duration) {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.byeTimer != nil {
		a.byeTimer.Stop()
	}
	a.byeTimer = time.AfterFunc(delay, func() {
		a.cancel()
	})
}

func main() {
	noOpen := flag.Bool("no-open", false, "Do not automatically open the app window")
	noAutoEnd := flag.Bool("no-auto-exit", false, "Keep server running after window closes")
	port := flag.Int("port", 0, "Local HTTP port (0 = auto-select free port)")
	flag.Parse()

	addr := fmt.Sprintf("127.0.0.1:%d", *port)
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		log.Fatalf("Failed to bind local port %s: %v", addr, err)
	}
	actualURL := "http://" + ln.Addr().String()

	uiSub, err := fs.Sub(uiFS, "ui")
	if err != nil {
		log.Fatalf("Failed to load embedded UI: %v", err)
	}

	ctx, cancel := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer cancel()

	mux := http.NewServeMux()
	srv := &appServer{
		store:     NewStore(""),
		cancel:    cancel,
		noAutoEnd: *noAutoEnd,
	}
	srv.registerRoutes(mux)
	mux.Handle("/", http.FileServer(http.FS(uiSub)))

	httpServer := &http.Server{
		Handler:           mux,
		ReadHeaderTimeout: 10 * time.Second,
	}

	go func() {
		if !*noOpen {
			time.Sleep(180 * time.Millisecond)
			openAppWindow(actualURL)
		}
	}()

	go func() {
		<-ctx.Done()
		shutCtx, shutCancel := context.WithTimeout(context.Background(), 3*time.Second)
		defer shutCancel()
		_ = httpServer.Shutdown(shutCtx)
	}()

	log.Printf("MYM-PC Typing Master v%s listening on %s", appVersion, actualURL)
	if err := httpServer.Serve(ln); err != nil && err != http.ErrServerClosed {
		log.Fatalf("Server error: %v", err)
	}
}
