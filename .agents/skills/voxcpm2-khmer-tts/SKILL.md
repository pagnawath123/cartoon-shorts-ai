---
name: voxcpm2-khmer-tts
description: Generate Khmer narration WAVs and batch audio for cartoon shorts using VoxCPM2.
---
Upstream: https://github.com/chomroeun123/voxcpm2-khmer-tts-
Run bash scripts/setup-khmer-tts.sh from repository root on Linux with Python 3.11. On Windows review upstream README and scripts/install_voxcpm2.ps1 before executing. Read vendor/voxcpm2-khmer-tts/README.md and references/low_vram_gguf_guide.md.
Use Khmer fine-tune ravuthz/VoxCPM2-khmer explicitly after checking model license and compatibility. Default CPU and --no-optimize for cloud smoke tests. Generate a short sample before batch generation. Use only consented reference voices. Spell numbers in Khmer words. Check pronunciation, sample rate, duration and silence; align captions to actual audio, not estimated word timing. Use batch JSON and audio_manifest.json for scene timing. Never upload private voice samples or activate paid compute without approval. Keep generated WAV and models outside Git. Upstream license not found at root; do not redistribute its source without permission.
Example after setup:
```bash
vendor/khmer-tts-venv/bin/python vendor/voxcpm2-khmer-tts/scripts/khmer_tts.py --model ravuthz/VoxCPM2-khmer --device cpu --no-optimize --text "សួស្តីអ្នកទាំងអស់គ្នា!" --output out/khmer-test.wav
```
Runtime and model quality are unverified. Do not claim successful synthesis before listening and checking output.
