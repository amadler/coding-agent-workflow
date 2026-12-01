# coding-agent-workflow

Template for AI-agent-assisted project workflow.

## What is this?

A reusable template that defines a complete **implementation pipeline** for AI coding agents.
It ensures consistent handling of plans, backlog, implementation, review, and archiving.

## Pipeline

```
Preflight -> [Groom] -> Implement -> Code Review -> Merge (HITL) -> Close
```

See [AGENTS.md](AGENTS.md) for full details.

## How to use

### New project
1. Copy this repo's contents to your project
2. Edit `AGENTS.md`:
   - Add project-specific build/test commands
   - Add non-obvious project facts
   - Add code style rules
3. Copy relevant skills to `.roo/skills/` or install globally in `~/.roo/skills/`
4. Install Husky: `npm install husky --save-dev && npx husky init`

### Existing project
1. Copy `AGENTS.md` to your project root
2. Copy desired skills to `.roo/skills/`
3. Adapt the pipeline to your project

## Skills included

| Skill | Description |
|-------|-------------|
| `plan-grooming` | Process plans from /plans/ into BACKLOG.md entries |
| `implement-backlog-item` | Implement a single backlog item on a feature branch |
| `code-review` | Review changes against standards and spec |
| `close-backlog-item` | Close completed items: verify, archive, update CHANGELOG |
| `working-with-GIT-repositories` | Git workflow: branch, commit, merge |
| `updating-backlog` | Create, update, complete backlog items |
| `audit-project-backlog` | Periodic cleanup and consistency audit |

## Requirements

- Node.js 18+
- Git
- Zoo (or compatible AI coding agent)
