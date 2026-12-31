#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
mkdir -p dist releases

echo "==> Running Go tests..."
go test -v ./...

echo "==> Building MYM-PC Typing Master v1.1 Windows 64-bit portable EXE (GUI mode)..."
CGO_ENABLED=0 GOOS=windows GOARCH=amd64 \
  go build -trimpath -ldflags="-s -w -H windowsgui" \
  -o dist/MYM-PC-Typing-Master.exe .

echo "==> Building Linux test binary..."
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
  go build -trimpath -ldflags="-s -w" \
  -o dist/mym-pc-typing-master-linux .

echo "==> Packaging Windows Portable ZIP..."
python3 - <<'PY'
import zipfile, os, shutil
zip_path = "dist/MYM-PC-Typing-Master-v1.1-Windows.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    zf.write("dist/MYM-PC-Typing-Master.exe", "MYM-PC-Typing-Master/MYM-PC-Typing-Master.exe")
    zf.write("README_MY.txt", "MYM-PC-Typing-Master/README_MY.txt")
shutil.copy2(zip_path, "releases/MYM-PC-Typing-Master-v1.1-Windows.zip")
print(f"Created {zip_path} ({os.path.getsize(zip_path):,} bytes)")
PY

ls -lh dist/ releases/
