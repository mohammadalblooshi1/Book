const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:390,height:900}});await ctx.addInitScript(()=>{const R=Date;const T=new R('2026-12-27T09:02:00+04:00').getTime();const o=R.now();globalThis.Date=class extends R{constructor(...a){super(...(a.length?a:[T+(R.now()-o)]))}static now(){return T+(R.now()-o)}};});
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://localhost:3330/_bk-test.html');await q.waitForTimeout(700);
const op=await q.$('.cbf');if(op)await op.click();else console.log('no opener', await q.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.className+':'+b.textContent.trim().slice(0,20)).slice(0,30).join(' | ')));
await q.waitForTimeout(500);
for(const t of ['abi maw3ed bukra 3al 5 el masa','cham el si3r?']){await q.fill('.cbi input',t);await q.press('.cbi input','Enter');await q.waitForTimeout(900);}
console.log(await q.$$eval('.cbb',x=>x.map(e=>(e.classList.contains('me')?'ME: ':'BOT: ')+e.textContent.trim().slice(0,200)).join('\n')));
console.log('errors',errs);await b.close()})();
