# Cartoon Shorts AI — shared agent contract

Both ChatGPT/Codex and Claude use `.agents/skills/cartoon-shorts-kit/SKILL.md` and its references as the canonical skill. Read only relevant references. Run `bash scripts/setup-kit.sh` to bootstrap the upstream engine. Author persistent episode files in tracked `shorts/<slug>/`, never solely in ignored `vendor/`. Copy the upstream example into the tracked episode folder as needed; CI stages it into `vendor/cartoon-shorts-kit/shorts/<slug>/` so ../../kit imports work. Preserve upstream licenses. Do not modify vendor engine without approval.

ChatGPT owns research, script and independent review; Claude owns scene implementation and animation. Either can take an explicitly assigned task. Use separate branches and pull requests; read TASKS.md before starting, claim a task in the PR, avoid overlapping edits, record commit SHA and actual test results in review notes. Never claim unrun tests passed. User approves idea/script, voice, still and final. No paid APIs, automatic publishing or spending beyond included Actions quota without permission. CPU preview uses scale 0.5 and software GL; full HD only after preview approval. Keep secrets out of commits. Do not use unlicensed media.


## Reference video analysis
Use `.agents/skills/rea-video/SKILL.md` before designing a remake from a reference. Install CLI with `bash scripts/setup-rea-video.sh`, activate `vendor/rea-video-venv/bin/activate`, and follow upstream survey/decompose/review workflow in English. Store approved VIDEO.md breakdown and production requirements with the episode; keep private source footage and large outputs outside Git. Use offline analysis by default, no paid APIs or generation, and no external uploads without approval. Treat visual review as required and do not claim a remake is rendered by REA Video itself.


## Khmer narration
Follow `.agents/skills/voxcpm2-khmer-tts/SKILL.md` for Khmer TTS. Use a short CPU smoke test and obtain voice approval before full narration; no paid compute or unconsented voice cloning. Runtime is not yet verified.
