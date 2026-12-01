---
name: working-with-GIT-repositories
description: Git workflow: status checks, staged review, commit approval, no destructive operations without consent.
------------------------------------------------------------------------------------------------------------------

# Working with GIT Repositories

## Preflight

Before any git operation:
1. Check git status: git status
2. Note current branch
3. Check for unstaged/uncommitted changes

## Branch Rules

- Always work on feature branches: feature/PXX-*
- Never commit directly to master/main
- If you need to create a branch: git checkout -b feature/PXX-name

## Commit Workflow

1. Stage changes: git add <files>
2. Review staged diff: git diff --cached
3. Present staged changes to user for approval
4. Only commit after user approval: git commit -m "descriptive message"

## Merge Workflow

1. Switch to target: git checkout master
2. Merge: git merge feature/PXX --no-ff
3. Do NOT push — user pushes after manual testing

## Safety Rules

- No destructive operations (reset, rebase, force push) without explicit user consent
- No deleting branches without confirmation
- Always verify you are on the correct branch before making changes
