# AGENTS.md

This file defines the **implementation pipeline** and **available skills** for this project.

Agents MUST follow the pipeline when implementing backlog items. Do not skip steps.

---

## Implementation Pipeline

When asked to implement a backlog item (e.g. "implement P42" or "implement plan from /plans/foo.md"), follow this sequence:

```
Preflight -> [Groom] -> Implement -> Code Review -> Merge (HITL) -> Close
```

### Step 0: Preflight (ALWAYS)
1. Identify the backlog item (P##) or plan file
2. **Check current branch** — if on master/main, STOP and create a branch: `git checkout -b feature/PXX-short-description`
3. If branch already exists, use it (resuming work)
4. Load relevant skills from the list below

### Step 1: Groom (if plan exists in /plans/)
Use skill: **plan-grooming**
- Read the plan from /plans/
- Check if BACKLOG.md entry already exists — do NOT duplicate
- Check consistency with other plans and ADRs — report conflicts, do not block
- Create/update BACKLOG.md entry with link to plan
- Mark plan as ## Groomed: YYYY-MM-DD

### Step 2: Implement
Use skill: **implement-backlog-item**
- Work exclusively on the feature branch
- Implement + tests
- Commit with descriptive message

### Step 3: Code Review
Use skill: **code-review**
- Review changes against project standards and spec
- Fix any issues found

### Step 4: Merge (HITL)
1. Present summary of changes to the user
2. Wait for user decision: merge (local only, no push) or manual merge
3. Do NOT push master

### Step 5: Close (after merge)
Use skill: **close-backlog-item**
- Verify: npm run build, npm test
- Mark BACKLOG.md as DONE
- Archive plan to zip (max 1 per month)
- Add entry to CHANGELOG.md under ## Unreleased

---

## Available Skills

### Core Pipeline Skills (MUST use)
- **plan-grooming** — When a plan in /plans/ needs a BACKLOG.md entry
- **implement-backlog-item** — When implementing a backlog item
- **code-review** — After implementation, before merge
- **close-backlog-item** — After merge, to close the item properly

### Supporting Skills (use when needed)
- **working-with-GIT-repositories** — All git operations
- **updating-backlog** — Creating or updating BACKLOG.md entries
- **audit-project-backlog** — Periodic cleanup and consistency audit
- **fix-broken-tests** — When tests are failing
- **handoff** — When handing off to another agent session

---

## Critical Rules

1. ALWAYS work on a feature branch — never implement on master/main
2. ALWAYS run build + tests before marking anything as DONE
3. NEVER push master — user pushes after manual testing
4. ALWAYS present a checklist summary before attempt_completion
5. NEVER modify ADRs or plans outside Architect mode
6. Keep BACKLOG.md entries concise — link to plans instead of duplicating

---

## Non-Obvious Project Facts

*Add project-specific facts here when using this template.*

---

## Build / Test / Lint

*Add project-specific commands here when using this template.*

---

## Code Style

*Add project-specific style rules here when using this template.*
