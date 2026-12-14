const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), assert = require('node:assert/strict');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1210-742-0_26.1210.742.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const root = path.resolve('public'), output = path.resolve(process.env.QA_URL ? 'tmp/qa-order-public' : 'tmp/qa-order');
fs.mkdirSync(output,{recursive:true});
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const server = http.createServer((req,res) => {
  const u = new URL(req.url,'http://localhost'), file = path.resolve(root,'.'+decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
  if (!file.startsWith(root+path.sep)) return res.writeHead(403).end();
  fs.readFile(file,(error,body) => { if (error) return res.writeHead(404).end(); res.setHeader('Content-Type',types[path.extname(file)] || 'application/octet-stream'); res.end(body); });
});
(async () => {
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const base = process.env.QA_URL || 'http://127.0.0.1:'+server.address().port, browser = await chromium.launch({channel:'chrome',headless:true});
  const errors = [];
  try {
    for (const width of [320,390,768,1440]) {
      const page = await browser.newPage({viewport:{width,height:900}});
      page.setDefaultTimeout(10000);
      page.on('pageerror',error => errors.push(error.message));
      await page.goto(base,{waitUntil:'networkidle'});
      assert.equal(await page.locator('.bubble-guide').count(),4);
      assert.equal(await page.locator('.bubble-options li').count(),12);
      assert.ok((await page.locator('.golden-explainer').innerText()).includes('Golden y comodín son distintos'));
      assert.equal(await page.locator('.holiday-offer').getAttribute('data-deadline'),'2026-12-25T23:59:00-05:00');
      assert.equal(await page.locator('.holiday-countdown').isVisible(),true);
      assert.deepEqual(await page.locator('.countdown-unit small').allTextContents(),['DÍAS','HORAS','MINUTOS','SEGUNDOS']);
      assert.equal(await page.locator('.holiday-title').evaluate(el=>getComputedStyle(el).fontFamily.includes('Arial')),true);
      assert.equal(await page.locator('.holiday-offer').evaluate(el=>getComputedStyle(el).textTransform),'uppercase');
      assert.ok(await page.locator('.holiday-time').evaluate(el=>parseFloat(getComputedStyle(el).borderTopWidth)>0));
      const stars=await page.locator('.holiday-offer > .holiday-spark').evaluateAll(els=>els.map(el=>({x:el.getBoundingClientRect().x,width:el.getBoundingClientRect().width})));
      assert.equal(stars.length,2);assert.ok(stars[0].x<width*.12 && stars[1].x>width*.85);
      assert.equal(await page.locator('.snow-flake').count(),30);
      assert.equal(await page.locator('.snowfall').evaluate(el=>getComputedStyle(el).pointerEvents),'none');
      const badge=await page.locator('.starting-price .money').last().evaluate(el=>{const s=getComputedStyle(el);return {font:parseFloat(s.fontSize),color:s.color,border:s.borderTopColor,bg:s.backgroundColor};});
      assert.ok(badge.font<=21); assert.equal(badge.color,'rgb(38, 60, 50)'); assert.equal(badge.border,'rgb(181, 193, 165)'); assert.equal(badge.bg,'rgb(234, 240, 223)');
      await page.screenshot({path:path.join(output,`holiday-${width}.png`)});
      await page.locator('#burbujas').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
      await page.screenshot({path:path.join(output,`bubbles-explanation-${width}.png`)});
      await page.locator('.bubble-art img').first().evaluate(img=>img.decode());
      await page.locator('.bubble-art').first().click();
      await page.locator('.review-dialog[open]').waitFor();
      await page.locator('.review-full').evaluate(img=>img.decode());
      assert.ok((await page.locator('#review-dialog-title').innerText()).includes('Potter Box'));
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.review-dialog').isVisible(),false);
      const form = page.locator('#box-form');
      const box = value => form.locator(`input[name="box"][value="${value}"]`);
      const size = value => form.locator(`input[name="size"][value="${value}"]`);
      const step = async n => { await page.waitForFunction(index => !document.querySelectorAll('[data-order-step]')[index].hidden,n); };
      const settle = async selector => {await page.locator(selector).evaluate(async el=>{await Promise.all(el.getAnimations().map(animation=>animation.finished.catch(()=>{})));});await page.waitForFunction(()=>{const y=document.querySelector('#box-form').getBoundingClientRect().top;return y>=0&&y<=42;},{},{timeout:5000});};
      assert.equal(await form.locator('[data-order-step]:visible').count(),1);
      assert.equal(await form.locator('[data-order-next]').isEnabled(),false);
      assert.equal(await form.locator('[type=submit]').isVisible(),false);
      await box('Potter Box').check(); await step(1);
      assert.equal(await size('10 burbujas sorpresa + 1 Golden').count(),1);
      assert.equal(await size('15 burbujas sorpresa + 1 Golden').count(),1);
      assert.equal(await size('10 burbujas sorpresa').count(),1); assert.equal(await size('15 burbujas sorpresa').count(),0);
      assert.equal(await form.locator('input[name=size]').count(),3);
      assert.equal(await form.locator('input[value="20 burbujas sorpresa"]').count(),0);
      const golden = form.locator('label:has(input[value="15 burbujas sorpresa + 1 Golden"])');
      assert.ok((await golden.innerText()).includes('$44.99'));
      await settle('#order-size');
      await page.screenshot({path:path.join(output,`golden-${width}.png`)});
      await size('15 burbujas sorpresa + 1 Golden').check(); await step(2);
      assert.ok((await form.locator('#summary-text').innerText()).includes('15 burbujas sorpresa + 1 Golden'));
      assert.equal(await form.locator('#price-text .money').getAttribute('aria-label'),'$44.99');
      assert.equal(await form.locator('[type=submit]').isVisible(),true);
      assert.notEqual(await page.locator('#idea').evaluate(el=>el===document.activeElement),true,'Mobile keyboard must not open automatically');
      await page.locator('#idea').fill('Para un cumpleaños, en tonos violeta.');
      await form.locator('[data-order-back]').click(); await step(1);
      assert.equal(await size('15 burbujas sorpresa + 1 Golden').isChecked(),true);
      await size('10 burbujas sorpresa + 1 Golden').check(); await step(2);
      assert.equal(await form.locator('#price-text .money').getAttribute('aria-label'),'$34.99');
      assert.equal(await page.locator('#idea').inputValue(),'Para un cumpleaños, en tonos violeta.');
      await form.locator('.order-steps button').first().click(); await step(0);
      await box('Beauty Box').check(); await step(1);
      assert.equal(await form.locator('.golden-choice').count(),2);
      assert.equal(await size('20 burbujas sorpresa + 2 Golden').count(),1);
      assert.equal(await form.locator('input[name=size]:checked').count(),0,'An unavailable Potter option must not leak into Beauty');
      await size('10 burbujas sorpresa').check(); await step(2);
      assert.equal(await form.locator('#price-text .money').getAttribute('aria-label'),'$19.99');
      await settle('#order-idea');
      await page.screenshot({path:path.join(output,`summary-${width}.png`)});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Page overflow at '+width);
      await form.locator('.order-steps button').first().click(); await step(0);
      await box('Anime Box').check(); await step(1); await size('15 burbujas sorpresa + 1 Golden').check(); await step(2);
      assert.equal(await form.locator('#price-text .money').getAttribute('aria-label'),'$34.99');
      await form.locator('.order-steps button').first().click(); await step(0);
      await box('Potter Box').check(); await step(1); await size('15 burbujas sorpresa + 1 Golden').click(); await step(2);
      let requested;
      await page.route('https://wa.me/**',async route => {requested=route.request().url();await route.fulfill({contentType:'text/html',body:'Consulta capturada para prueba; no se envió ningún mensaje.'});});
      await form.locator('[type=submit]').click(); await page.waitForURL('https://wa.me/**');
      const url = new URL(requested), text = url.searchParams.get('text');
      assert.equal(url.pathname,'/50766344468');
      for (const token of ['Potter Box','15 burbujas sorpresa + 1 Golden','premium','$44.99','cumpleaños']) assert.ok(text.includes(token),token);
      assert.ok(!text.includes('$45')&&!text.includes('20 burbujas sorpresa'));
      await page.close(); console.log(JSON.stringify({width,autoAdvance:'1 → 2 → 3',golden:'correct box options',back:'selection and idea preserved',whatsapp:'captured without sending',overflow:false}));
    }
    const goldenCases = [
      ['Beauty Box','15 burbujas sorpresa + 1 Golden',1,'$29.99'],
      ['Beauty Box','20 burbujas sorpresa + 2 Golden',2,'$39.99'],
      ['Letter Box','15 burbujas sorpresa + 1 Golden',1,'$29.99'],
      ['Letter Box','20 burbujas sorpresa + 2 Golden',2,'$39.99'],
      ['Anime Box','15 burbujas sorpresa + 1 Golden',1,'$34.99'],
      ['Anime Box','20 burbujas sorpresa + 1 Golden',1,'$44.99'],
    ];
    for(const [boxName,label,count,expectedPrice] of goldenCases) {
      const p=await browser.newPage({viewport:{width:390,height:900}});p.on('pageerror',e=>errors.push(e.message));
      await p.goto(base,{waitUntil:'domcontentloaded'});
      if(boxName==='Letter Box') await p.locator('.bubble-guide[data-guide="letter"] .box-shortcut').click();
      else await p.locator(`input[name=box][value="${boxName}"]`).check();
      await p.waitForFunction(()=>!document.querySelector('#order-size').hidden);
      const option=p.locator(`label:has(input[name=size][value="${label}"])`);
      assert.ok((await option.getAttribute('class')).includes('golden-choice'));
      assert.equal(await option.locator('.golden-label').count(),1);
      assert.ok((await option.innerText()).includes(`Incluye ${count} producto`));
      assert.equal(await option.locator('.money').getAttribute('aria-label'),expectedPrice);
      if(count===2 || boxName==='Anime Box') {
        await p.locator('#elige').evaluate(async el=>{await Promise.all(el.getAnimations({subtree:true}).filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})));});
        await p.locator('#box-form').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
        await p.screenshot({path:path.join(output,`golden-${boxName.split(' ')[0].toLowerCase()}-${count}.png`)});
      }
      await option.locator('input').check();await p.waitForFunction(()=>!document.querySelector('#order-idea').hidden);
      assert.ok((await p.locator('#summary-text').innerText()).includes(label));
      let sentURL;
      await p.route('https://wa.me/**',async route=>{sentURL=route.request().url();await route.fulfill({contentType:'text/html',body:'Prueba sin envío.'});});
      await p.locator('#box-form [type=submit]').click();await p.waitForURL('https://wa.me/**');
      const url=new URL(sentURL),message=url.searchParams.get('text');
      assert.equal(url.pathname,'/50766344468');
      assert.ok(message.includes('burbujas sorpresa'));
      assert.ok(message.includes('Un comodín puede sumar 1 o 2 burbujas'));
      for(const text of [boxName,label,expectedPrice,`Incluye ${count} producto${count>1?'s':''} Golden (premium) adicional${count>1?'es':''}.`]) assert.ok(message.includes(text),text);
      if(count===2)assert.ok(!message.includes('Incluye 1 producto Golden'));
      await p.close();
    }
    console.log(JSON.stringify({newGoldenOptions:6,labels:'same styling as Potter',goldenCounts:'1 and 2 verified in WhatsApp',messagesSent:0}));
    const reduced = await browser.newPage({reducedMotion:'reduce',viewport:{width:390,height:900}});
    reduced.on('pageerror',error=>errors.push(error.message));
    await reduced.goto(base,{waitUntil:'networkidle'});
    assert.equal(await reduced.locator('.snowfall').isVisible(),false);
    const first = reduced.locator('input[name=box]').first(); await first.focus(); await first.press('Space');
    await reduced.waitForFunction(()=>!document.querySelector('#order-size').hidden);
    const quantity = reduced.locator('input[name=size]').first(); await quantity.focus(); await quantity.press('ArrowRight');
    assert.equal(await reduced.locator('#order-size').isVisible(),true,'Arrow-key exploration stays on the step');
    await reduced.locator('[data-order-next]').click(); assert.equal(await reduced.locator('#order-idea').isVisible(),true);
    assert.equal(await reduced.locator('#order-idea').evaluate(el=>el.getAnimations().length),0);
    await reduced.close();
    const expiry = await browser.newPage({viewport:{width:390,height:900}});
    await expiry.clock.install({time:new Date('2026-12-25T23:58:58-05:00')});
    await expiry.goto(base,{waitUntil:'domcontentloaded'});
    assert.equal(await expiry.locator('[data-unit=days]').innerText(),'00');
    await expiry.clock.runFor(3000);
    assert.equal(await expiry.locator('.holiday-countdown').isVisible(),false);
    assert.equal(await expiry.locator('.holiday-stock').isVisible(),false);
    assert.ok((await expiry.locator('.holiday-title').innerText()).toLowerCase().includes('ha finalizado'));
    await expiry.reload({waitUntil:'domcontentloaded'});
    assert.equal(await expiry.locator('.holiday-countdown').isVisible(),false,'Expired campaign must not restart on reload');
    await expiry.close();
    const noJS = await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:900}});
    await noJS.goto(base); assert.equal(await noJS.locator('[data-order-step]:visible').count(),3); assert.equal(await noJS.locator('noscript a[href="https://wa.me/50766344468"]').isVisible(),true);
    assert.equal(await noJS.locator('.bubble-art').count(),4);await noJS.locator('.bubble-options summary').first().click();assert.equal(await noJS.locator('.bubble-options').first().locator('li:visible').count(),3);await noJS.close();
    assert.deepEqual(errors,[]); console.log(JSON.stringify({keyboard:'pass',reducedMotion:'pass',noJS:'contact available',jsErrors:0}));
  } finally {await browser.close(); await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
