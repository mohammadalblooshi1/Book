const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
for(const l of ['en','ar'])for(const w of [390,1280]){const ctx=await b.newContext({viewport:{width:w,height:900},timezoneId:'Asia/Dubai'});
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://localhost:3330/_bk-test'+(l==='ar'?'-ar':'')+'.html');await q.waitForTimeout(500);
await q.click('.stp[data-st="1"] [data-next]');await q.waitForTimeout(250);await q.locator('.pkv [data-v="week"]').click();await q.waitForTimeout(150);
const r=await q.$$eval('.pkd [data-d]',x=>x.slice(0,3).map(e=>e.dataset.d+':'+[...e.querySelectorAll('.pksh i')].map(i=>i.className?'#':'-').join('')+' "'+(e.querySelector('.pksr')||{}).textContent+'"'));
const nm=await q.$eval('.pkd [data-d]',e=>e.innerText.replace(/\s+/g,' '));
if(w===390)await q.locator('.pkd').screenshot({path:process.argv[2]+'/shape-'+l+'.png'});
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.pk']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
console.log(l,w,JSON.stringify(r),'| visible text',nm,'sx',sx,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',JSON.stringify(errs));await b.close()})();
