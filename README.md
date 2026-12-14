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

| Action                | master/main      | feature/* |
| --------------------- | ---------------- | --------- |
| Implement             | NEVER            | ALWAYS    |
| Commit                | Maintenance only | Yes       |
| Push                  | NEVER            | Yes       |
| Receive feature merge | Yes              | N/A       |

## Quality Pipeline

The following tools are enforced via Husky hooks (`pre-commit` and `pre-push`):

| Hook         | Step                      | Tool                   | Config file                        |
| ------------ | ------------------------- | ---------------------- | ---------------------------------- |
| pre-commit   | Branch name validation    | `validate-branch-name` | [`.validate-branch-namerc.json`](.validate-branch-namerc.json) |
| pre-commit   | Lint staged files         | `lint-staged` + ESLint | [`eslint.config.mjs`](eslint.config.mjs) |
| pre-commit   | Dead code detection       | `knip`                 | [`knip.json`](knip.json)           |
| pre-push     | Architecture validation   | `dependency-cruiser`   | [`.dependency-cruiser.cjs`](.dependency-cruiser.cjs) |
| pre-push     | Type checking             | `tsc --noEmit`         | `tsconfig.json`                    |
| pre-push     | Unit tests                | `vitest` / `jest`      | —                                  |
| pre-push     | Smoke tests               | `vitest` / `jest`      | —                                  |

## Skills included

| Skill                         | Description                                                           |
| ----------------------------- | --------------------------------------------------------------------- |
| plan-grooming                 | Process plans from /plans/ into BACKLOG.md entries                    |
| implement-backlog-item        | Implement a single backlog item on a feature branch                   |
| code-review                   | Review changes against standards and spec                             |
| close-backlog-item            | Close completed items: verify, archive, CHANGELOG, maintenance commit |
| working-with-git-repositories | Git workflow: branch, commit, merge, push rules                       |
| updating-backlog              | Create, update, complete backlog items                                |
| audit-project-backlog         | Periodic cleanup and consistency audit                                |
| e2e-writing                   | Writing Playwright E2E tests (if applicable)                          |

## Setup

### 1. Clone & install dependencies

```bash
npm install
```

### 2. Install Husky

```bash
npx husky init
```

### 3. Customize for your project

1. Edit [`ARCHITECTURE.md`](ARCHITECTURE.md) — fill in `// TODO:` sections:
   - Layer architecture
   - Technology stack
   - Testing standards

2. Edit [`knip.json`](knip.json) — list your project's entry points.

3. Edit [`.dependency-cruiser.cjs`](.dependency-cruiser.cjs) — define your project's layer directories and uncomment rules.

4. Edit [`AGENTS.md`](AGENTS.md) — fill in:
   - Build/test commands under `## Build / Test / Lint`
   - Non-obvious project facts under `## Non-Obvious Project Facts`
   - Code style rules under `## Code Style`

### 4. Verify setup

```bash
npm run lint        # ESLint
npm run arch:check  # dependency-cruiser
npm run deadcode    # knip
npm run typecheck   # tsc --noEmit
npm test            # unit tests
```

## Requirements

- Node.js 18+
- Git
- Zoo (or compatible AI coding agent)