const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const base=process.argv[2];
const ctx=await b.newContext({permissions:['clipboard-read','clipboard-write']});const p=await ctx.newPage();p.on('pageerror',e=>errs.push('builder: '+e.message));await p.goto(base+'builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(1200);
await p.fill('#bName','Glow Salon');await p.fill('#bType','Beauty salon');await p.fill('#bServices','Haircut - 45 min');await p.fill('#bHours','Daily 9:00–21:00');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(2000);
await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await p.click('[data-sadd="sizes"]').catch(()=>{});if(await p.$('#sBody')){await p.fill('#sBody','Kids kit: 4–5y, 6–7y');await p.click('#sOk');await p.waitForTimeout(500)}
await p.click('#plink');await p.waitForTimeout(800);const url=await p.$eval('#plUrl',e=>e.value);await p.click('#plCopy');await p.waitForTimeout(200);const btn=await p.$eval('#plCopy',e=>e.textContent);
const wa=await p.$eval('#plWa',e=>decodeURIComponent(e.href).slice(0,60));console.log('wa',wa);console.log('link length',url.length,'|',url.slice(0,70)+'…','| copy:',btn);await p.screenshot({path:'/tmp/claude-0/s/377259322654/scratchpad/plink-b.png'});
for(const w of [390,1280]){const q=await ctx.newPage();await q.setViewportSize({width:w,height:900});q.on('pageerror',e=>errs.push('view: '+e.message));await q.goto(url);await q.waitForTimeout(2500);
const t=await q.title(),h1=await q.$eval('h1',e=>e.textContent).catch(()=>'-'),sz=await q.$('.xs-sizes')?'yes':'no',flow=await q.$('#f')?'yes':'no',cl=await q.evaluate(()=>!!window.PHXB);
await q.click('.stp[data-st="1"] [data-next]').catch(e=>errs.push('no next'));await q.waitForTimeout(300);const nt=await q.$$eval('.pkt [data-t]',x=>x.length);
console.log(w,'title',t,'| h1',h1,'| sizes',sz,'| form',flow,'| client',cl,'| times',nt);if(w===390)await q.screenshot({path:'/tmp/claude-0/s/377259322654/scratchpad/plink-v.png'});await q.close()}
console.log('errors',errs);await b.close()})();
