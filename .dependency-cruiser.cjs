// Dependency cruiser configuration
// Source: adapted from coding-agent-workflow template
//
// HOW TO USE:
// 1. Define your project's layer directories in the `layers` object below.
// 2. Adjust the `includeOnly` pattern to match your source directories.
// 3. Run: npx depcruise --config .dependency-cruiser.cjs --output-type err src

// TODO: Define your project's layer directories
const LAYERS = {
  domain: "TODO",        // e.g., "src/domain", "src/data"
  config: "TODO",        // e.g., "src/config"
  adapters: "TODO",      // e.g., "src/(fetchers|llm|sheets|storage)"
  app: "TODO",           // e.g., "src/app", "src/index\\.ts$"
};

module.exports = {
  forbidden: [
    // ── No circular dependencies ────────────────────────────
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true },
    },

    // ── Domain must NOT depend on I/O layers ────────────────
    // TODO: uncomment and adjust paths when layers are defined
    // {
    //   name: "domain-not-dependent-on-io",
    //   severity: "error",
    //   from: { path: `^${LAYERS.domain}/` },
    //   to: { path: `^${LAYERS.adapters}/` },
    // },

    // ── Only app layer may import adapters ──────────────────
    // TODO: uncomment and adjust paths when layers are defined
    // {
    //   name: "only-composition-imports-adapters",
    //   severity: "error",
    //   from: {
    //     path: "^src/",
    //     pathNot: `^(${LAYERS.app}|${LAYERS.adapters})/`,
    //   },
    //   to: { path: `^${LAYERS.adapters}/` },
    // },
  ],
  options: {
    includeOnly: "^(src|tests)/",
    tsConfig: { fileName: "tsconfig.json" },
    tsPreCompilationDeps: true,
  },
};