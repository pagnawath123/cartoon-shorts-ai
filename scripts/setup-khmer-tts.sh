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
"$p" -m pip install torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cpu
"$p" -m pip install "voxcpm==2.0.3" soundfile numpy huggingface_hub "torch==2.8.0" "torchaudio==2.8.0"
"$p" -c 'import torch, soundfile; print(torch.__version__); assert callable(torch.jit.script); from voxcpm import VoxCPM'
"$p" vendor/voxcpm2-khmer-tts/scripts/khmer_tts.py --help
