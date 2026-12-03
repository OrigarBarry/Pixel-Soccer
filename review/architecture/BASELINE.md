# Git mirror Play and save baseline

The tests use the untouched game mirror at `e97a4057cac57ea51fa2d63089d3728dc009c38a` served over loopback. The game uses its existing classic script loader. The SHA-256 of the sorted per-file hash listing from `git ls-files -z game | xargs -0 sha256sum | sha256sum` is `5fd97689bc3df7ebd994f3cd25df5447492c5d8e511d1bff197e0b2fb748ea99` for 70 tracked files. No build, packaging step, live artifact call or game change is involved.

Run from the repository root. Use Playwright available through your Node environment and set `PF_CHROME` to its Chromium shell if needed.

```sh
python3 -m http.server 18731 --bind 127.0.0.1 --directory game
```

In another terminal:

```sh
node review/architecture/check-mirror.cjs /tmp/pixel-soccer-play.png
```

The harness uses an isolated 1280×720 browser and steps the game's existing update functions with computer players, using the engine’s fast test mode. It runs three seeds with 100-second halves. It lets the half-time sequence advance for 1,500 frames and invokes the shipped skip function so the second half can start. The ordinary intermission awaits input once its presentation finishes. These short matches establish continuity through core phases, with scoring balance and real-time presentation left to the publication check.

The persistence comparison uses the game's migration on the pre-save snapshot, so expected load defaults such as the vault do not register as persistence damage. This is a new version 7 franchise in a disposable browser, exercising IndexedDB and the game’s native save and load. Live-account storage and compatibility with a historical version 5 or 6 fixture remain to be tested against the synced artifact before production refactoring.

[Architecture and ownership map](../../notes/architecture/README.md)

## Recorded results

The Playwright Chromium run completed all three matches in 37.294 seconds of harness wall time. The browser reported zero page errors and zero failed requests. The longest observed continuous non-live play phase was 240 frames. The three short matches averaged 3.33 goals.

| Weather | Final score | Frames to finish |
| --- | --- | ---: |
| Clear | 2–1 | 14,012 |
| Rain | 3–0 | 14,808 |
| Heavy pitch | 2–2 | 14,772 |

The version 7 franchise with 382 players passed full equality against the migrated snapshot and save validation. The initial save and load took 467 ms. The same check passed again after a full page reload. All 69 mirror JavaScript files and the harness passed Node syntax checks.

[Final heavy-pitch frame](mirror-play.png)
