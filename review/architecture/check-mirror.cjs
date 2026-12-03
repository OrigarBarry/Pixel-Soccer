const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.PF_CHROME,args:['--no-sandbox']});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720}});
    const errors = [];
    const requestFailures = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',req=>requestFailures.push({url:req.url(),error:req.failure()?.errorText}));
    await page.addInitScript(() => {
      window.requestAnimationFrame = () => 1;
    });
    await page.goto(process.env.SOCCER_TEST_URL || 'http://127.0.0.1:18731/',{waitUntil:'load'});
    await page.waitForFunction(() => Store.mode === 'local');
    const evidence = await page.evaluate(async () => {
      const saveStart = performance.now();
      const save = newFranchise({name:'Baseline Check',teamId:LEAGUE_TEAM_IDS[0]});
      const expected = migrateSave(JSON.parse(serializeSave(save)));
      await Store.save(save);
      const loaded = await Store.load(save.id);
      const storage = {
        mode:Store.mode, version:loaded?.version, expected:JSON.parse(serializeSave(expected)),
        observed:JSON.parse(serializeSave(loaded)), validation:validateSave(loaded),
        players:Object.keys(loaded?.players||{}).length, ms:Math.round(performance.now()-saveStart)
      };
      if (Store.lastError) throw Store.lastError;
      const matchStart = performance.now();
      const results = [];
      demoStop();
      S.autoAI = true;
      S.fastSim = true;
      S.sound = false;
      S.rules = true;
      S.periodLen = 100;
      S.speed = 'NORMAL';
      S.firstMatch = false;
      const options = ['clear','rain','heavy'];
      for (const [index,weather] of options.entries()) {
        Math.random = mulberry32(17300+index);
        const [a,b] = generateQuickTeams('ARCH'+index);
        let result;
        launchMatch({teams:[a.ident,b.ident],home:0,lineups:[qpLineup(a),qpLineup(b)],tac:[a.tac,b.tac],decider:'draw',kind:'quick',test:true,noOutro:true,weather,onEnd:value=>{result=value;}});
        if (!S.autoAI) throw Error('Both teams must be computer-controlled');
        let phaseFrames = 0, phaseKey = '', maxRestart = 0, frames = 0;
        const phases = new Set();
        for (; frames < 40000 && !result; frames++) {
          const key = S.screen + ':' + S.phase + ':' + S.period;
          if (key !== phaseKey) { phaseKey = key; phaseFrames = 0; }
          phaseFrames++;
          phases.add(key);
          if (S.screen === 'play') {
            if (S.phase !== 'live') maxRestart = Math.max(phaseFrames,maxRestart);
            update();
          } else if (S.screen === 'intermission') { if (S.inter?.t < 1500) interTick(); else skipIntermission(); }
          else if (S.screen === 'replay') replayTick();
          else if (S.screen === 'intro') introTick();
          else if (S.screen === 'outro') outroTick();
          else throw Error('Unexpected match screen '+key);
        }
        if (!result) throw Error('Match stalled '+weather+' '+phaseKey+' at '+frames);
        if (maxRestart > 900) throw Error('Restart exceeded 900 frames in ' + weather);
        results.push({weather,score:result.score,frames,maxRestart,phases:[...phases]});
      }
      render();
      return {storage,results,matchMs:Math.round(performance.now()-matchStart)};
    });
    if (process.argv[2]) await page.screenshot({path:process.argv[2]});
    const {expected, observed, ...storage} = evidence.storage;
    console.log(JSON.stringify({evidence: {...evidence, storage}, errors, requestFailures}, null, 2));
    assert.deepEqual(errors, []);
    assert.deepEqual(requestFailures, []);
    assert.deepEqual(storage.validation, []);
    assert.deepEqual(observed, expected);
    await page.reload({waitUntil:'load'});
    await page.waitForFunction(() => Store.mode === 'local');
    const reloaded = await page.evaluate(async id => JSON.parse(serializeSave(await Store.load(id))), expected.id);
    assert.deepEqual(reloaded, expected);
    assert.deepEqual(errors, []);
    console.log('Full migrated franchise round-trip passed again after reloading the page.');
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
