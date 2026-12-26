const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
for(const l of ['en','ar'])for(const w of [390,1280]){const ctx=await b.newContext({viewport:{width:w,height:900},timezoneId:'Asia/Dubai'});
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.clock.install({time:new Date('2026-12-27T10:02:00+04:00')});await q.goto('http://localhost:3330/_bk-test'+(l==='ar'?'-ar':'')+'.html');await q.waitForTimeout(500);
await q.click('.stp[data-st="1"] [data-next]');await q.waitForTimeout(250);await q.locator('.pkv [data-v="today"]').click().catch(()=>{});await q.waitForTimeout(150);
const s0=await q.$eval('#pkFr span',e=>e.textContent);const first=await q.$eval('.pkt [data-t]',e=>e.dataset.t);await q.locator('.pkt [data-t]').first().click();await q.waitForTimeout(150);
await q.click('[data-fresh]');await q.waitForTimeout(150);const m1=await q.$eval('#pkFr small',e=>e.textContent);
await q.clock.fastForward('02:00:00');await q.click('[data-fresh]');await q.waitForTimeout(200);const m2=await q.$eval('#pkFr small',e=>e.textContent);const s2=await q.$eval('#pkFr span',e=>e.textContent);const tm=await q.$eval('#tm',e=>e.value)+' soon='+await q.$eval('#pkSoon b',e=>e.textContent);const sel=await q.$eval('#pkSel',e=>e.hidden);
if(w===390)await q.locator('.pk').screenshot({path:process.argv[2]+'/fresh-'+l+'.png'});
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.pk']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
console.log(l,w,'|',s0,'| first',first,'| recheck',m1,'| +2h',m2,'|',s2,'| tm',JSON.stringify(tm),'selHidden',sel,'sx',sx,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',JSON.stringify(errs));await b.close()})();
