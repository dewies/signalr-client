# AGENTS.md

## Cursor Cloud specific instructions

This repo is the `@aspnet/signalr` TypeScript client library, extracted from the ASP.NET Core SignalR monorepo. It is a **library** (not a runnable application).

### Monorepo path emulation

Build scripts in `package.json` reference `../node_modules/` and `../tslint.json` (the original monorepo parent). The update script installs build tools at `/tmp/signalr-parent/` and symlinks `/node_modules` → `/tmp/signalr-parent/node_modules` so these paths resolve correctly.

### Key dev commands

| Command | Purpose |
|---|---|
| `npm run build` | Full clean + lint + compile (ESM, CJS, browser UMD) + minify |
| `npm run build:lint` | TSLint only (`../tslint.json` config) |
| `npm run build:esm` | TypeScript → ES module output in `dist/esm/` |
| `npm run build:cjs` | TypeScript → CommonJS output in `dist/cjs/` |
| `npm run build:browser` | Rollup UMD bundle → `dist/browser/signalr.js` |
| `npm run build:uglify` | Minify → `dist/browser/signalr.min.js` |

### Config files created for dev environment

These files were not in the original extracted repo (they lived in the parent monorepo) and are created by the environment setup:

- `tsconfig.json` — TypeScript compiler config (target ES5, no strict)
- `rollup.config.js` — Rollup config for UMD browser bundle
- `build/process-dts.js` — Strips `@internal` members from `.d.ts` files
- `/tslint.json` — TSLint rules (at parent level, referenced as `../tslint.json`)
- `src/globals.d.ts` — Type declarations for `NodeJS.Timer` and permissive `setTimeout`/`clearTimeout` signatures

### Gotchas

- There are **no automated tests** in this extracted sub-package. The original `npm test` script directs you to run tests from the parent `clients/ts` folder, which is not available here.
- The `setTimeout` call in `LongPollingTransport.ts:182` has reversed arguments (timeout value first, callback second) — this is an existing bug in the source, not introduced by the dev setup.
- Node.js 22+ treats `.js` files as ESM by default in some contexts. Use `.cjs` extension or `require()` from a CommonJS context when testing the CJS build output.
