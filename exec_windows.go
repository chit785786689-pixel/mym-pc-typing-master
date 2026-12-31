//go:build windows

package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
)

func hideCmdWindow(cmd *exec.Cmd) {
	cmd.SysProcAttr = &syscall.SysProcAttr{
		HideWindow: true,
	}
}

// openAppWindow launches the UI in Edge or Chrome "--app" mode for a clean native desktop feel,
// falling back to the default system browser if neither is found.
func openAppWindow(url string) {
	candidates := []string{
		filepath.Join(os.Getenv("ProgramFiles(x86)"), "Microsoft", "Edge", "Application", "msedge.exe"),
		filepath.Join(os.Getenv("ProgramFiles"), "Microsoft", "Edge", "Application", "msedge.exe"),
		filepath.Join(os.Getenv("ProgramFiles"), "Google", "Chrome", "Application", "chrome.exe"),
		filepath.Join(os.Getenv("ProgramFiles(x86)"), "Google", "Chrome", "Application", "chrome.exe"),
		filepath.Join(os.Getenv("LOCALAPPDATA"), "Google", "Chrome", "Application", "chrome.exe"),
	}

	for _, browser := range candidates {
		if browser == "" {
			continue
		}
		if _, err := os.Stat(browser); err == nil {
			cmd := exec.Command(browser, "--app="+url, "--window-size=1280,860")
			hideCmdWindow(cmd)
			if err := cmd.Start(); err == nil {
				return
			}
		}
	}

	cmd := exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	hideCmdWindow(cmd)
	_ = cmd.Start()
}
