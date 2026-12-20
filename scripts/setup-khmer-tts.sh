#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p vendor out
if [[ ! -d vendor/voxcpm2-khmer-tts/.git ]]; then
  git clone https://github.com/chomroeun123/voxcpm2-khmer-tts-.git vendor/voxcpm2-khmer-tts
fi
git -C vendor/voxcpm2-khmer-tts rev-parse HEAD
python3.11 -m venv vendor/khmer-tts-venv
p=vendor/khmer-tts-venv/bin/python
"$p" -m pip install torch torchaudio --index-url https://download.pytorch.org/whl/cpu
"$p" -m pip install voxcpm soundfile numpy huggingface_hub
"$p" -c 'import torch, soundfile; from voxcpm import VoxCPM; print(torch.__version__)'
"$p" vendor/voxcpm2-khmer-tts/scripts/khmer_tts.py --help
