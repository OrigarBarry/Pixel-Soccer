# Live-page check for the architecture baseline (Claude, 3 Dec 2026)

This is the Claude checkpoint that `notes/architecture/README.md` asks for ("the next owner with live access should record the artifact version, compare a SHA-256 inventory of all live files to `game/`, and confirm the nightly owner's half-time window").

## Live page vs Git mirror
- Live artifact `d709d040-1b8c-484b-a6a5-32bd7e068c54` is at version **1796100484-c589** (published 30 Nov from this repo's commit `e97a405`). Nothing was published after it.
- All **70** live files (index.html and 69 under js/) have the same SHA-256 as `game/` on `main` (`e97a405`). No sync commit is needed. The mirror the baseline was taken from **is** the live game.

## Codex harness, re-run here
- `review/architecture/check-mirror.cjs`, run from this branch with Chrome at `/usr/bin/google-chrome` (`PF_CHROME`, Playwright via `NODE_PATH`): **passed**. Zero page errors, zero failed requests, the save round-trip passed before and after a reload, and the longest non-live stop was 240 frames.
- **It repeats on one machine but not across machines.** Two runs here gave identical results: clear 4-2 (15,297 frames), rain 2-0 (13,757) and heavy 1-1 (14,071). BASELINE.md recorded 2-1, 3-0 and 2-2 for the same seeds. `Math.random` is seeded, but the engine still reads the clock in about 21 places (`Date.now` / `performance.now`), and the browser builds differ. **Before/after comparisons must use the same machine and browser, run back to back.** Don't compare against the numbers in BASELINE.md. Or remove the clock reads from the simulation path first, as part of the pilot.

## Repository and coordination
- The repo was renamed to `OrigarBarry/Pixel-Soccer`. The old URL still redirects. The Claude clone now points at the new name.
- There are no open pull requests and no open issues. The branches are `main`, `docs/portfolio-architecture-2026-12-03` (its one commit is also in the Codex branch) and `codex/soccer-architecture-baseline`.
- **Half-time window.** The only unticked item in NIGHTLY-LIST.md "Next up" is the half-time show. It touches the engine renderer and `arena.js` intermission, which are the same surfaces as the proposed renderer contract. No nightly report has been written since 30 Nov, and that item has not been started. Holding it until Barry says otherwise is being asked of Barry in the Pixel Soccer project chat. Until then, the renderer surfaces are free for the integration owner.
- Publication rule unchanged: only a Claude chat with the live page publishes, and it syncs `game/` first. Any architecture branch that changes `game/` must be re-based on the then-current `main` and pass the CLAUDE.md test gate (local serve, Playwright 1280x720, CPU matches, no page errors, no stalled restarts) before review.

## Review notes on the proposal
- The renderer-phase pilot (weather + crowd as the two independent owners) fits what's here. `weather.js` and `crowd.js` already draw through a few engine calls, and nothing else edits them right now.
- Watch the draw order the nets now use (`netItems` in engine.js, shared with `jumbo.js`). It is sorted by depth with the players and the ball, not a fixed phase. Leave it out of the first contract.
- Save keys (`pixelsoccer-*`, `ps`, IndexedDB `pixelsoccer-franchise`) must not be renamed (CLAUDE.md). The harness already checks the round-trip.
