# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repo Is

This repository provides a structured agent context workspace scaffold — a system for AI agents and humans to share persistent working context across sessions via a `.agents/` directory.

Two main components:
- `agents.sh` — Bash script that scaffolds/manages the `.agents/` workspace
- `scripts/update_repo_context.py` — Python script that generates `.agents/index/repo-tree.md`

## Common Commands

```bash
# Scaffold the .agents/ workspace (skip existing files)
bash agents.sh

# Overwrite all scaffold files
bash agents.sh --force

# Remove all scaffold files
bash agents.sh --clean

# Regenerate the repo directory tree
python3 scripts/update_repo_context.py

# Regenerate with custom depth
python3 scripts/update_repo_context.py --max-depth 3

# Validate the Python script compiles
python3 -m py_compile scripts/update_repo_context.py
```

## agents.sh Behavior

- Detects project type (node, python, go, rust, ruby, jvm, make, docker) by checking for marker files
- Creates `.agents/{AGENTS.md,active.md,sessions/,topics/,private/,index/}` structure
- Appends `.agents/private/` to `.gitignore`
- Runs `update_repo_context.py` automatically unless `--no-generate` is passed
- `--max-depth N` controls tree depth (default: 4)

## .agents/ Workspace Structure

| Path | Purpose |
|------|---------|
| `.agents/AGENTS.md` | Policy and reading-order rules for agents |
| `.agents/active.md` | Hot working state — current focus, blockers, next action |
| `.agents/topics/` | Durable knowledge persisted across sessions |
| `.agents/sessions/` | Per-task checkpoints (gitkeep placeholder only) |
| `.agents/private/` | Gitignored local-only notes |
| `.agents/index/repo-tree.md` | Auto-generated directory tree |

## Agent Context Protocol

When doing meaningful work in any repo using this scaffold:
1. Read `.agents/active.md` before starting
2. Update `.agents/active.md` when focus, blockers, or next steps change
3. Create a session note in `.agents/sessions/YYYY-MM-DD-short-topic.md` at checkpoints
4. Promote durable, evidenced knowledge to `.agents/topics/`

Reading priority when information conflicts: explicit user instruction > codebase state > AGENTS.md > active.md > topics/ > sessions/ > repo-tree.md
