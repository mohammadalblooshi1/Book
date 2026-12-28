const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
for(const [u,w] of [['_bk-test.html',390],['_bk-test-ar.html',390],['_bk-test.html',1280],['_bk-test-ar.html',1280]]){const q=await b.newPage({viewport:{width:w,height:900}});q.on('pageerror',e=>errs.push(e.message));await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(600);
const h=await q.$eval('.xs-sizes h2',e=>e.textContent),lead=await q.$eval('.psz p',e=>e.textContent);
await q.click('[data-szs="6–7y"]');await q.click('[data-szs="32"]');await q.click('[data-szs="8–9y"]');await q.click('[data-csig="knock"]');
const nt=await q.$eval('#nt',e=>e.value);const pr=await q.$$eval('.psz [aria-pressed=true]',x=>x.map(e=>e.textContent).join(','));
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.xs-sizes']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
console.log(u,w,h,'|',lead,'| pressed',pr,'| note',JSON.stringify(nt),'sx',sx,'axe',v.length?v:'none');if(w===390)await q.locator('.xs-sizes').screenshot({path:process.argv[2]+'/sz-'+(/ar/.test(u)?'ar':'en')+'.png'});await q.close()}
console.log('errors',errs);await b.close()})();
