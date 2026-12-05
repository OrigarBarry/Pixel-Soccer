# Box-net scoring and presentation regression

This opt-in Chromium probe recreates one high shot at each goal line. It starts the ordinary generated match, stages a free shot just before the line, and advances the game's own ball update. It checks that each goal counts exactly once on the crossing update. It also measures the aim marker against the crossbar height, the ball's initial height, its travel into the net, the back-net impact and its return to ground. The screenshots show the second goal five updates after crossing.

| Game source | Scoring | Presentation |
| --- | --- | --- |
| Main mirror `e7551552be6e9070a4ff8592648ffb5eb17ac93e`, game tree from `e97a4057cac57ea51fa2d63089d3728dc009c38a` | Both goals counted once on the first update | Both entered at height 14.82, reached depth 12.5, rippled the back net and settled. Aim marker matched the full goal height. [Receipt](current.json) · [Frame](current.png) |
| Pre-fix parent `3bbc3c49251772f259c9affbc0a3f2c3c0de48db` | Same goals and timing | Both balls stayed at depth 6 with zero height and no back-net impact. Aim marks were 1.8 world units lower. [Receipt](parent.json) · [Frame](parent.png) |

The fixed run exited 0 and the historical control exited 1. Both had zero page exceptions and failed requests. A repeat produced identical JSON. The existing mirror gate also passed on the fixed tree. Three CPU matches finished with a longest restart of 240 frames, and a 382-player version 7 franchise round-tripped through IndexedDB and page reload. [Mirror gate](mirror-check.txt)

Serve the chosen checkout's `game/` on loopback with `python3 -m http.server 18731 --bind 127.0.0.1 --directory game`. With Playwright available, run `node review/architecture/box-net/check.cjs http://127.0.0.1:18731/ /tmp/box-net.png`. Set `PF_CHROME` for an explicit Chromium executable. The optional second argument saves the current frame. The fixture stages the shot after release and covers the measured crossing and presentation. Ordinary player input, other shot types and live hosting are outside its coverage.

The [Dec 3 Claude inventory](../LIVE-CHECK.md) matched this 70-file mirror to Artifact `1796100484-c589`. The game's sorted per-file SHA-256 inventory digest remains `5fd97689bc3df7ebd994f3cd25df5447492c5d8e511d1bff197e0b2fb748ea99`. All evidence here came from the local pinned mirror. [Scope reservation #3](https://github.com/OrigarBarry/Pixel-Soccer/issues/3)
