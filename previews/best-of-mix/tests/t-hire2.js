const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(800);
await p.fill('#bName','Jump Party Rentals');await p.fill('#bType','Party rental and bouncy castles for events');await p.fill('#bServices','Table - 90 min');await p.fill('#bHours','Daily 9-23');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(1500);
const fit=await p.$$eval('#sFit button',x=>x.map(e=>e.dataset.sadd));console.log('fit has hire:',fit.includes('hire'));
await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
await p.click('[data-sadd="hire"]');await p.fill('#sBody','Chairs – up to 300\nRound tables – up to 30\nخيمة كبيرة – لين ٢');await p.click('#sOk');await p.waitForTimeout(300);

const h=await p.evaluate(()=>document.getElementById('frame').srcdoc);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test.html',h);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test-ar.html',h.replace('<html lang="en"','<html lang="ar" dir="rtl"'));
for(const [u,w] of [['_bk-test.html',390],['_bk-test-ar.html',390],['_bk-test.html',1280],['_bk-test-ar.html',1280]]){const q=await b.newPage({viewport:{width:w,height:900}});q.on('pageerror',e=>errs.push(e.message));
await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(600);
const cards=await q.$$eval('.xs-hire [data-hire]',x=>x.map(e=>e.dataset.hire+'≤'+e.dataset.hmax));const mut=await q.$$eval('.xs-hire [data-hstep]',x=>x.map(e=>e.dataset.hstep).join(','));
await q.locator('.xs-hire .phr').nth(0).locator('[data-hstep]').nth(1).click();await q.locator('.xs-hire .phr').nth(0).locator('[data-hstep]').nth(1).click();await q.fill('#phq1','12');await q.waitForTimeout(80);const n0=await q.$eval('#nt',e=>e.value);await q.fill('#phq2','9');await q.dispatchEvent('#phq2','change');
await q.waitForTimeout(100);const bv=await q.$eval('#phq2',e=>e.value)+' dis:'+await q.$$eval('.xs-hire [data-hstep]',x=>x.map(e=>e.disabled?1:0).join(''))+' on:'+await q.$$eval('.xs-hire .phr.on',x=>x.length);
const nt=await q.$eval('#nt',e=>e.value);for(const k of [0,1,2])await q.fill('#phq'+k,'0');await q.waitForTimeout(100);const nt2=await q.$eval('#nt',e=>e.value);
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.xs-hire']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const t=await q.$eval('.xs-hire h2',e=>e.textContent);
console.log(u,w,'h2',t,'|',JSON.stringify(cards),mut,'| two taps + typed',JSON.stringify(n0),'| tent capped',JSON.stringify(bv),'| note',JSON.stringify(nt),'| cleared',JSON.stringify(nt2),'sx',sx,'axe',v.length?v:'none');
if(w===390)await q.locator('.xs-hire').screenshot({path:process.argv[2]+'/hire-'+(/ar/.test(u)?'ar':'en')+'.png'});await q.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
