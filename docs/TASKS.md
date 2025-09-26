# TASKS — Task 4 DevOps Project


## 2025-09-26 — Repo Initialization
- Initialized Git repo with `git init -b main`
- Added `server.js`, `.gitignore`, `README.md`
- First commit: "chore: initial scaffold"
- Pushed to GitHub with `git push -u origin main`


## 2025-09-27 — Branching and Feature Work
- Created `dev` branch: `git checkout -b dev`
- Pushed `dev` to GitHub
- Created feature branch: `feature/add-health-endpoint`
- Commit: `feat(health): add /health endpoint`
- Opened PR #3 → merged into `dev` using squash


## 2025-09-28 — Release v0.1.0
- Merged `dev` → `main`
- Created annotated tag `v0.1.0`
- Pushed tags to GitHub: `git push --tags`