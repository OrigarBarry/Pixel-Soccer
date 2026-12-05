'use strict';

const { chromium } = require('playwright');

async function main() {
  const url = process.argv[2];
  if (!url) throw Error('Usage: node check.cjs <local game URL> [screenshot.png]');
  const browser = await chromium.launch({
    executablePath: process.env.PF_CHROME,
    args: ['--no-sandbox', '--mute-audio']
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const pageErrors = [];
    const failedRequests = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('requestfailed', request => failedRequests.push(request.url()));
    await page.addInitScript(() => { window.requestAnimationFrame = () => 1; });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => Store.mode === 'local');

    const cases = await page.evaluate(() => {
      demoStop();
      S.autoAI = true;
      S.rules = true;
      S.diff = 'NORMAL';
      S.speed = 'NORMAL';
      S.periodLen = 100;
      S.firstMatch = false;
      S.sound = false;
      const round = number => Math.round(number * 1000) / 1000;

      return NETS.map((net, end) => {
        Math.random = mulberry32(61523 + end);
        const [a, b] = generateQuickTeams('BOX NET');
        launchMatch({
          teams: [a.ident, b.ident], home: 0,
          lineups: [qpLineup(a), qpLineup(b)], tac: [a.tac, b.tac],
          kind: 'quick', test: true, noOutro: true, weather: 'clear', decider: 'draw'
        });
        S.phase = 'live';
        const scoringTeam = 1 - net.team;
        const scorer = teamSkaters(scoringTeam)[0];
        for (const player of players) Object.assign(player, { x: CX + 90, y: CY, vx: 0, vy: 0 });

        Object.assign(scorer, { x: CX, y: net.lineY + net.front * 22, fx: 0, fy: -net.front, charge: 0 });
        const aim = humanAim(scorer, true, true);
        const expectedAimY = net.lineY - 1 - aim.h * NET_H;
        Object.assign(puck, {
          x: CX, y: net.lineY + net.front, vx: 0, vy: -net.front * 8,
          owner: null, lastTouch: scorer, shotTeam: scoringTeam, h: 0, vh: 0, inNet: false,
          shot: { zone: 'high', h: 0.78, cat: 'net', gy: net.lineY, d0: 22, done: false }
        });
        let crossingFrame = null;
        for (let frame = 1; frame <= 3; frame++) {
          updatePuck();
          if (puck.inNet) { crossingFrame = frame; break; }
        }
        const depth = () => (net.lineY - puck.y) * net.front;
        const entered = { depth: round(depth()), height: round(puck.h || 0), score: S.score.slice(), phase: S.phase };
        let peakDepth = depth();
        let backImpact = false;
        for (let frame = 0; frame < 32; frame++) {
          updatePuck();
          peakDepth = Math.max(peakDepth, depth());
          if (typeof NETFX !== 'undefined') {
            backImpact ||= NETFX.some(effect => effect.n === end && effect.kind === 'back');
          }
          if (end === 1 && frame === 4) {
            S.cam = 'CLOSE';
            sizeCanvas();
            updateCamera(true);
            render();
          }
        }
        const expectedHeight = round(0.78 * NET_H);
        const expectedScore = scoringTeam ? [0, 1] : [1, 0];
        const aimMatches = aim.on && Math.abs(aim.y - expectedAimY) < 0.001;
        const scoreMatches = JSON.stringify(entered.score) === JSON.stringify(expectedScore)
          && JSON.stringify(S.score) === JSON.stringify(expectedScore);
        const netTravel = peakDepth > entered.depth + 3 && peakDepth <= NET_D;
        return {
          end, crossingFrame, entered, finalScore: S.score.slice(), finalDepth: round(depth()),
          peakDepth: round(peakDepth), backImpact, finalHeight: round(puck.h || 0), expectedHeight,
          aimY: round(aim.y), expectedAimY: round(expectedAimY),
          passed: aimMatches && scoreMatches && crossingFrame === 1 && entered.phase === 'goal'
            && entered.height === expectedHeight && netTravel && backImpact && !puck.h
        };
      });
    });

    if (process.argv[3]) await page.screenshot({ path: process.argv[3] });
    const passed = cases.every(entry => entry.passed) && !pageErrors.length && !failedRequests.length;
    console.log(JSON.stringify({ cases, pageErrors, failedRequests, passed }, null, 2));
    if (!passed) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
