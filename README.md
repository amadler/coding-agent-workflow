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

## Git Rules

| Action | master/main | feature/* |
|--------|-------------|-----------|
| Implement | NEVER | ALWAYS |
| Commit | Maintenance only | Yes |
| Push | NEVER | Yes |
| Merge into | feature/* | N/A |

## Skills included

| Skill | Description |
|-------|-------------|
| plan-grooming | Process plans from /plans/ into BACKLOG.md entries |
| implement-backlog-item | Implement a single backlog item on a feature branch |
| code-review | Review changes against standards and spec |
| close-backlog-item | Close completed items: verify, archive, CHANGELOG, maintenance commit |
| working-with-GIT-repositories | Git workflow: branch, commit, merge, push rules |
| updating-backlog | Create, update, complete backlog items |
| audit-project-backlog | Periodic cleanup and consistency audit |

## How to use

### New project
1. Copy this repo's contents to your project
2. Edit AGENTS.md with project-specific details
3. Install Husky: npm install husky --save-dev && npx husky init
4. Copy .husky/pre-commit and .husky/pre-push

### Setup

1. Install Husky:
   npm install husky --save-dev
   npx husky init

2. Copy hooks from template:
   copy .husky/pre-commit .husky/pre-commit
   copy .husky/pre-push .husky/pre-push

### Requirements
- Node.js 18+
- Git
- Zoo (or compatible AI coding agent)
