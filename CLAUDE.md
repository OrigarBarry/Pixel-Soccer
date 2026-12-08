# Working rules for Claude (chats and scheduled runs)

Barry is not technical. Write to him in plain words, with screenshots, not code.

## The game and its copy
- The live page (artifact slug `d709d040-1b8c-484b-a6a5-32bd7e068c54`) is the source of truth. `game/` is a copy of it.
- **Before changing anything, sync:** list_files on the page, then read_file with `paths` in batches of up to 32. The files are saved under random names, so match each to its path by sha256. Put them in `game/` (index.html and js/). If anything differs from the repo, commit "Sync from live page <version>" first.
- **After publishing** a new page version (publish_files, changed files only, base_version = the version you started from), copy the same files into `game/` and push, so the repo never falls behind the page.
- This game has nothing to do with the Pixel Hockey repo (OrigarBarry/pixel-hockey). Never look for soccer files there and never change hockey files.

## Gameplay rules
- Read `notes/conversion-notes.md` before changing gameplay; add every new decision to it.
- Agreed so far: 3-on-3 with rolling subs, no offside, cards (no sin bin), league draws (3-1-0), added time, advantage, grass ball friction (BALL in engine.js: roll 0.02 + drag 0.01 x speed per frame, Barry 30 Nov; the old 0.983 is the CLASSIC option in Settings > BALL FEEL). Weather matches (weather.js, Barry 30 Nov): about 1 in 3 match days rain, a heavy pitch or snow; Settings can keep them clear. Boot styles are COSMETIC ONLY (looks and kick sounds). Grip in the weather (BOOT_GRIP) is an option, Settings > Gameplay > BOOT GRIP IN WEATHER, OFF by default (Barry 30 Nov): never turn it on by default. Change these only with Barry's say-so.
- Never build anything listed under "Ask Barry first" in `NIGHTLY-LIST.md`.
- Never rename save keys; migrate old saves on load.

## Testing (before every publish)
Serve `game/` locally (`python3 -m http.server`) and drive it with Playwright (/usr/bin/google-chrome, --no-sandbox) at 1280×720. The game state is global: `S`, `update()`; `S.autoAI = true` plays computer against computer. Expect zero page errors, roughly 2–3 goals a game, and restarts that never stall (watch `S.phase`). Publish only a passing build.

## Git
Never force-push main. If a push is rejected, rebase onto the new main and try again.

## All work in progress lives on GitHub (Barry, 8 Dec, every chat and agent, Codex included)
Several chats and agents work on this game, and GitHub is the one place they can all see each other.
- **Before you start:** fetch, then read the **open pull requests** (`gh api "repos/OrigarBarry/pixel-soccer/pulls?state=open"`)
  and recently pushed branches. Every open PR is someone's work in progress. If your task overlaps one, build on its
  branch or tell Barry. Search **all branches**, not just `main` and the live page, before deciding something
  "doesn't exist".
- **While you work:** push to your own branch as soon as you have a first working change, and after every step.
  Never leave work only on one machine or only in a chat. With the first push, open a **draft pull request** into
  `main`. Its description is your notice board: what's done, what's left, what needs Barry's go-ahead. Keep it up to date.
- **When you finish:** mark the PR ready and say whether it is tested and whether it is live. Merging into `main` and
  publishing still need Barry's go-ahead (the rules above). Once it's published and merged, the open-PR list only
  shows work that isn't live yet.
- A chat that can only edit the live page writes what it changed in `NIGHTLY-LIST.md`, or asks a chat that can push
  to open the PR, so nothing is invisible.
