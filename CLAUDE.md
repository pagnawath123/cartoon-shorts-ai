# Claude production instructions

Read and follow AGENTS.md, TASKS.md and `.agents/skills/cartoon-shorts-kit/SKILL.md`. Use the canonical shared skill; no duplicate copy required. Implement assigned episode scenes in tracked shorts directories, open a PR, report measured checks and hand off to ChatGPT for independent review. Do not render full HD before user approval.


## Reference video analysis
Use `.agents/skills/rea-video/SKILL.md` before designing a remake from a reference. Install CLI with `bash scripts/setup-rea-video.sh`, activate `vendor/rea-video-venv/bin/activate`, and follow upstream survey/decompose/review workflow in English. Store approved VIDEO.md breakdown and production requirements with the episode; keep private source footage and large outputs outside Git. Use offline analysis by default, no paid APIs or generation, and no external uploads without approval. Treat visual review as required and do not claim a remake is rendered by REA Video itself.
