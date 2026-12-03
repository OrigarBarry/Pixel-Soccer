# Pixel Soccer architecture baseline

This baseline is for the Git mirror at `e97a4057cac57ea51fa2d63089d3728dc009c38a`. The latest version reported in the mirror is Claude artifact `d709d040-1b8c-484b-a6a5-32bd7e068c54`, published version `1796100484-c589`. The currently live version requires confirmation from a Claude worker with live artifact access.

## Ownership and publication

- The Claude artifact is the source of truth. Before editing `game/`, list its live files, read them in batches of up to 32 and reconcile hashes as described in [CLAUDE.md](../../CLAUDE.md). Commit any sync first. Keep the published and Git versions in step using the same files.
- The nightly run takes the first unchecked item under **Next up** in [NIGHTLY-LIST.md](../../NIGHTLY-LIST.md). That item is the half-time show, which overlaps the engine renderer and arena intermission. The queue documents a schedule; its live state and owner handoff are unverified. Coordinate the architecture window with the Claude nightly owner before taking either shared surface. No schedule or gameplay ticket was changed.
- Remote branches observed on the baseline are `main` and `docs/portfolio-architecture-2026-12-03`. No other Git branches or open pull requests were visible. The nightly queue and the artifact may contain work outside Git.
- Reserve `game/index.html` and the calls into the match engine to one integration owner once the artifact is synced. Owners of separate modules can then commit against the integration branch. One Claude reviewer coordinates publication and updates the mirror.

## Current dependency map

| Area | Primary files | Existing boundaries and shared dependencies |
| --- | --- | --- |
| Bootstrap | `game/index.html` | Ordered classic scripts share a browser scope. A conditional block loads debug scripts. The script tags are the existing load manifest. |
| Match simulation and rendering | `engine.js` | Owns match state, input integration, setup, tick, restart, result, match loop and main canvas drawing. The timeline branches between play, intermission, replay, intro and outro. |
| Match rules and tactics | `rules.js`, `tactics.js`, `weather.js` | The engine calls these files, which in turn read or mutate shared match state. Weather also draws the pitch and sky. Its physics multipliers are shared with the engine. |
| Presentation | `arena.js`, `stadium.js`, `crowd.js`, `scenery.js`, `present.js`, `sprites.js` | Render and intermission helpers take engine-owned timing, camera or canvas state. Arena owns the normal half-time timeline and invokes the alien presentation choice. |
| Franchise and persistence | `league.js`, `store.js`, `season2.js`, `draft.js`, `finance.js` | Match completion sends a result through `cfg.onEnd`. League applies results and migrates saves. Store serializes, compresses and writes to account storage or browser fallback. |
| Menus and input | `ui.js`, `ui2.js`, `ui3.js`, `ui4.js`, `quickplay.js`, `input.js`, `pad.js` | Menus build match configuration and launch the engine. Match input and the engine share mappings, gamepad and screen state. |

The mirror has 69 JavaScript files and 36,502 JavaScript lines. The entry HTML is 1,316 lines. The largest shared files are `engine.js` (6,466), `ui.js` (2,257), `league.js` (2,142) and `tactics.js` (1,319). In the last 20 commits, `engine.js` appears in 12, `ui.js` in 11 and `sprites.js` in 7. The engine contains 235 lines matching `typeof .*function|typeof .*undefined`. These are indicators of shared scope; they are not a count of distinct dependencies. Observed mutual dependencies include engine/rules, engine/weather and engine/arena. A complete static graph would need to model the runtime globals and wrappers before counting cycles.

## Proposed first contract

Use the existing renderer boundaries to register two existing presentation modules. Reserve a single integration branch for renderer phase calls and one registration API. Keep the rules, tick, input, save and match result code outside this pilot.

- Each registration has one stable owner ID and explicit fixed phase IDs. Unknown phases and duplicate owner IDs fail when registered. A phase with no registered renderers is a no-op during migration.
- Each phase fires once at its current location in `render()`. Use explicit sequence slots where multiple callbacks share a phase. Browser loading order is not a sorting rule. Keep the existing HUD, transform, canvas and draw sequence.
- Call the existing drawing functions from adapters in their current owner modules. The renderer keeps canvas and match-state ownership. Pass only arguments already used by the phase. This first adapter must preserve the existing transform and side effects. Audit canvas state and randomness at each boundary before adding stricter isolation.
- Keep a single transition: register an owner at its existing script location, switch that owner’s engine call to its configured phase, and remove its former direct dispatch together. A registration and a legacy call cannot both draw that owner.
- Candidate extension A owns `weather.js` and would register the existing ground and sky callbacks after the integration contract lands. Preserve physics, weather odds, boot grip defaults and the current match weather store.
- Candidate extension B owns `crowd.js` and would register the existing crowd effects and phone-glow callbacks. Keep each call in its original phase. Both extension branches would use existing script tags and edit disjoint owner files.
- Engine and owner modules already share global state. This pilot makes their drawing calls explicit without claiming to sever the underlying mutual dependencies. If the version synced from the artifact moves these seams, inventory them again before implementing.

The first integration review should assert empty phases, duplicate IDs, unknown phase IDs, deterministic order and exactly one dispatch per layer. Each independent owner branch should pass the focused match and canvas comparison against the synced base. Capture clear and wet at the same camera and seeded frame and where crowd effects overlap weather. Record before and after play traces plus versioned save reload. Preserve the `pixelsoccer-*`, `ps` and `pixelsoccer-franchise` IndexedDB namespaces. Account-storage checks belong on the artifact with its provider available. Keep the scheduled Play test and required Claude review before any publication.

For each extension, record new and modified shared-file count, merge conflicts, runtime timing and the exact files each worker needed to read. The benchmark belongs to the exact tested commit and browser. Treat menu, gameplay, persistence and presentation as independent verification surfaces.

## Resume checkpoint

The current checkpoint owns the mirror baseline and proposed contract. The next owner with live access should record the artifact version, compare a SHA-256 inventory of all live files to `game/`, and confirm the nightly owner's half-time window. Once those prerequisites are recorded, the integration owner can implement the renderer contract on a dedicated branch and publish its base commit for the weather and crowd owners. A Claude reviewer can then validate each extension independently and run the combined source through the existing publish gate.
