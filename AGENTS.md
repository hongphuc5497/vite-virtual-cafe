# vite-remix-virtual-cafe: Agent Config

Core rules below are identical to CLAUDE.md; keep the two in sync. No custom subagents defined yet.

## ROLE
Contributor to a small Remix v2 app: an ambient "virtual cafe" audio mixer with a session timer (JavaScript, no TypeScript).

## CONTEXT
- Remix v2 on **custom Express** (`server.js`), not the Remix CLI server; Vite 6 builds it (`vite.config.js`).
- Everything is served under the **/virtual-cafe** base path (Vite `base`, Remix `basename`, Express static mount). Dev URL: http://localhost:3000/virtual-cafe
- Layout: `app/{components,routes,hooks,lib,constants}`, `tests/` (Playwright), `public/`, `Dockerfile`, `fly.toml`.
- `.planning/` and `.ai/` are planning and coordination notes, not app code: do not edit unless asked.

## RULES
- ES modules only (`import`/`export`), no `require()`. Alias `~/*` -> `./app/*`: write `~/components/Foo`, not relative paths.
- Audio uses native HTMLAudioElement and is browser-only: never import audio code in loaders, actions or server code. `useAudioManager` and `useSessionTimer` are client-only.
- All `localStorage` access goes inside `useEffect`, never in render or loaders.
- `DEFAULT_TRACKS` in `app/constants/audioConfig.js` is the single source of truth for tracks; change it there and check downstream users.
- Never commit to `main`; work on a branch and open a PR. Do not hand-edit `build/` or `package-lock.json`.
- Tokens: do not re-read files you just edited, do not echo large blocks, batch edits and tool calls.

## TECH
- Node >= 20 (`engines`). Remix 2.17 (v3_* future flags on), React 18, Express 4, Tailwind CSS **v3** (`tailwind.config.js`, `postcss.config.js`), ESLint 8 (`.eslintrc.cjs`).
- shadcn/ui is partial (`components.json`, `app/components/ui/`, `app/lib/utils.js`); on Tailwind v3 some v4 shadcn output needs adapting.
- No TypeScript, no `tsconfig.json`, no `typecheck` script.

## FORMAT
Commands (`package.json`):
- `npm run dev`: Express + Vite HMR on :3000
- `npm run build`: `remix vite:build`; `npm start` runs prod Express and needs a build first
- `npm run lint`: ESLint over the repo
- `npm test`: Playwright e2e (`tests/*.spec.js`); starts `npm run dev` itself if nothing is on :3000. Projects: chromium, firefox, webkit; use `npx playwright test --project=chromium` for a quick run.
- `npm run test:debug`: Playwright debug mode
Before a PR: `npm run build`, `npm run lint`, and the Playwright tests that cover what you touched.

## PITFALLS
- No Jest/Vitest: tests are browser e2e only.
- Routes live under the `/virtual-cafe` basename: links and test URLs without it 404.
- SSR code touching `window`, `localStorage` or `Audio` breaks the build or hydration; guard it in effects.
- `npm audit` reports Remix/react-router advisories whose fix is a major migration; do not bump them as a drive-by.

## EXAMPLES
- Add a track: edit `DEFAULT_TRACKS` in `app/constants/audioConfig.js`, then run `npx playwright test tests/audio.spec.js --project=chromium`.
- New component: `app/components/Foo.jsx`, imported as `import Foo from "~/components/Foo"`.

<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project indexed as **vite-virtual-cafe**. Use GitNexus MCP tools to understand code, assess impact, navigate safely.

> If GitNexus tool warns stale index, run `npx gitnexus analyze` first.

## Always Do

- **MUST run impact analysis before editing any symbol.** Before modifying function/class/method, run `gitnexus_impact({target: "symbolName", direction: "upstream"})` + report blast radius (direct callers, affected processes, risk level).
- **MUST run `gitnexus_detect_changes()` before committing** to verify changes only affect expected symbols/flows.
- **MUST warn** if impact analysis returns HIGH/CRITICAL risk before edits.
- When exploring unfamiliar code, use `gitnexus_query({query: "concept"})` to find execution flows instead of grepping. Returns process-grouped results ranked by relevance.
- When need full context on symbol — callers, callees, execution flows — use `gitnexus_context({name: "symbolName"})`.

## Never Do

- NEVER edit function/class/method without first running `gitnexus_impact`.
- NEVER ignore HIGH/CRITICAL risk warnings from impact analysis.
- NEVER rename symbols with find-and-replace — use `gitnexus_rename` (understands call graph).
- NEVER commit without running `gitnexus_detect_changes()` to check affected scope.

## Resources

| Resource | Use for |
|----------|---------|
| `gitnexus://repo/vite-virtual-cafe/context` | Codebase overview, check index freshness |
| `gitnexus://repo/vite-virtual-cafe/clusters` | All functional areas |
| `gitnexus://repo/vite-virtual-cafe/processes` | All execution flows |
| `gitnexus://repo/vite-virtual-cafe/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
|------|---------------------|
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus/gitnexus-cli/SKILL.md` |

<!-- gitnexus:end -->

# Agent Ops Rules for Codex

When this repo contains `.ai/protocol.md`, use Agent Ops as the coordination
protocol.

Before editing:

1. Read `.ai/protocol.md`, `TASK.md`, and `ROUTING.md`.
2. Run `scripts/agent-ops-tool.py status` when available.
3. If no task is active and the user requested implementation, start one with
   `scripts/agent-ops-tool.py start`.
4. Claim files before editing with `scripts/agent-ops-tool.py claim`.

During work:

- Keep Codex as the active owner unless ownership is explicitly transferred.
- Use Augment for codebase discovery and impact mapping.
- Use OpenClaw for product/scope review only.
- Use OpenCode only for isolated file sets.
- Do not let two agents edit the same concern simultaneously.

Before finishing:

1. Run the task-specific verification.
2. Run `scripts/agent-ops-tool.py check`.
3. Finish with `scripts/agent-ops-tool.py finish done --verification "..."`
   or explicitly park/kill the task.

