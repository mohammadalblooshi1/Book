const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const C=process.argv.slice(2);
for(const t of C){const ctx=await b.newContext({viewport:{width:390,height:900}});await ctx.addInitScript(()=>{const R=Date;const T=new R('2026-12-27T09:02:00+04:00').getTime();const o=R.now();globalThis.Date=class extends R{constructor(...a){super(...(a.length?a:[T+(R.now()-o)]))}static now(){return T+(R.now()-o)}};});
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://localhost:3330/_bk-test-ar.html');await q.waitForTimeout(500);await q.click('.cbf');await q.waitForTimeout(300);
await q.fill('.cbi input',t);await q.press('.cbi input','Enter');await q.waitForTimeout(700);
const r=await q.$$eval('.cbb',x=>x.slice(2).filter(e=>!e.classList.contains('me')).map(e=>e.textContent.trim().slice(0,110)).join(' / '));console.log('«'+t+'» → '+r);await ctx.close()}
console.log('errors',errs);await b.close()})();
