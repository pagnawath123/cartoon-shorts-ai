#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
command -v ffmpeg >/dev/null || { echo "Install FFmpeg first"; exit 1; }
command -v ffprobe >/dev/null || { echo "Install FFprobe first"; exit 1; }
python3 -m venv vendor/rea-video-venv
source vendor/rea-video-venv/bin/activate
python -m pip install "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"
python -m pip uninstall -y opencv-python
python -m pip install --force-reinstall --no-deps "opencv-python-headless>=4.8,<5"
rea-video --help
