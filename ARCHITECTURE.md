# Architecture & Coding Standards

This document defines the **mandatory architecture rules and clean-code standards** enforced automatically by Husky, ESLint, `dependency-cruiser`, and `knip`.

Every AI agent and developer MUST read and follow these rules before generating code.

---

## 1. How to use this document

1. **Copy** this file into your project.
2. **Replace** placeholder sections (`// TODO:`) with your actual architecture.
3. **Keep** the generic rules (SOLID, complexity limits, naming) — they are proven defaults.
4. **Regions** marked `<!-- generic -->` are safe to keep as-is.
5. **Regions** marked `<!-- project-specific -->` MUST be filled per project.

---

## 2. Layered Architecture (Dependency Inversion Principle) <!-- project-specific -->

<!-- TODO: Define your project's layer architecture here.
     Example structure (from a real project):

1. **Domain Layer (`src/domain/`, `src/data/`)**
   - Pure data models, business rules, validation.
   - MUST NOT import anything from infrastructure layers.
   - All functions MUST be deterministic (Pure Functions).

2. **Configuration Layer (`src/config/`)**
   - Environment variables, static queries.
   - May import only external libs and domain types.

3. **Adapter / Infrastructure Layer (`src/infrastructure/`)**
   - I/O operations (network, database, external APIs).
   - Adapters MUST NOT import each other.
   - May import only from domain and config.

4. **Orchestration Layer (`src/app/`, `src/index.ts`)**
   - Only place that knows all layers.
   - Dependency Injection, wiring.
-->

<!-- TODO: Fill in your project's layer names and rules below -->
```text
Layer 1 (Domain):   // TODO
Layer 2 (Config):   // TODO
Layer 3 (Adapters): // TODO
Layer 4 (App):      // TODO
```

---

## 3. Clean Code & SOLID Rules (enforced by ESLint) <!-- generic -->

To avoid error loops during `pre-commit`, all generated code MUST satisfy these limits:

### 3.1 Single Responsibility (`max-lines-per-function: 50`)
- No function or method may exceed **50 lines of code** (blank lines and comments excluded).
- If a function is longer, split it into smaller private helpers or separate classes.

### 3.2 Low Cyclomatic Complexity (`complexity: 8`)
- Maximum **8 decision paths** (`if`, `else`, `switch`, `&&`, `||`, `?:`) per function.
- Prefer early returns, lookup tables, or strategy objects over nested `if/else`.

### 3.3 Interface Segregation (`max-params: 4`)
- A function or constructor may accept at most **4 parameters**.
- Use a Parameter Object (`deps: { db, logger, service }`) for more dependencies.

### 3.4 Strict Typing (`no-explicit-any: error`, `consistent-type-imports: error`)
- `any` is FORBIDDEN — use `unknown` + runtime validation (Zod, io-ts, etc.).
- Type-only imports MUST use `import type { ... }` syntax.

### 3.5 Cognitive Complexity (`cognitive-complexity: 15`)
- SonarJS cognitive complexity limit. Helps keep code readable.

---

## 4. Repository Hygiene (`knip` & Git) <!-- generic -->

- **Zero dead code**: No unused exports, files, variables, or `package.json` dependencies. If you refactor, delete old code in the same commit.
- **Branch naming**: Never work directly on `master`/`main`. Use only names matching the configured pattern (see `.validate-branch-namerc.json`).
- **Architecture validation**: Run `depcruise` before push — circular dependencies and layer violations are blocked.

---

## 5. Testing Standards <!-- project-specific -->

<!-- TODO: Define your project's testing standards -->
```text
- Framework:     // TODO: e.g., Vitest, Jest
- Location:     // TODO: e.g., tests/ mirroring src/
- Smoke tests:  // TODO: e.g., tests/smoke/
- Coverage:     // TODO: minimum threshold
```

---

## 6. Technology Stack <!-- project-specific -->

<!-- TODO: Fill in your project's tech stack -->
```text
- Language:     TypeScript (strict mode)
- Runtime:      Node.js 18+
- Validation:   Zod (recommended)
- Testing:      // TODO
- Linting:      ESLint + typescript-eslint + SonarJS
- Architecture: dependency-cruiser
- Dead code:    knip