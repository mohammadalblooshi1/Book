const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(800);
await p.fill('#bName','Dune Cafe');await p.fill('#bType','Cafe and shisha lounge');await p.fill('#bServices','Table - 90 min');await p.fill('#bHours','Daily 9-23');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(1500);
const fit=await p.$$eval('#sFit button',x=>x.map(e=>e.dataset.sadd));console.log('cafe fit has ready:',fit.includes('ready'),'| has own:',fit.includes('own'));
await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
await p.click('[data-sadd="ready"]');await p.fill('#sBody','Karak on the table\nشيشة جاهزة – اختار النكهة في الملاحظات\nA high chair for a baby');await p.click('#sOk');await p.waitForTimeout(300);
await p.click('[data-sadd="own"]').catch(()=>{});if(await p.$('#sBody')){await p.fill('#sBody','Cake – welcome');await p.click('#sOk').catch(()=>{});await p.waitForTimeout(300)}
const h=await p.evaluate(()=>document.getElementById('frame').srcdoc);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test.html',h);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test-ar.html',h.replace('<html lang="en"','<html lang="ar" dir="rtl"'));
for(const [u,w] of [['_bk-test.html',390],['_bk-test-ar.html',390],['_bk-test.html',1280],['_bk-test-ar.html',1280]]){const q=await b.newPage({viewport:{width:w,height:900}});q.on('pageerror',e=>errs.push(e.message));
await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(600);
const cards=await q.$$eval('.xs-ready .pwh',x=>x.map(e=>e.dataset.ready));
await q.locator('.xs-ready .pwh').nth(1).click();await q.locator('.xs-ready .pwh').nth(0).click();await q.waitForTimeout(150);
const own=await q.$('.xs-own .pwh');if(own)await own.click();await q.waitForTimeout(150);
const nt=await q.$eval('#nt',e=>e.value);await q.locator('.xs-ready .pwh').nth(1).click();await q.waitForTimeout(150);const nt2=await q.$eval('#nt',e=>e.value);
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.xs-ready']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const t=await q.$eval('.xs-ready h2',e=>e.textContent);
console.log(u,w,'h2',t,'|',JSON.stringify(cards),'| note',JSON.stringify(nt),'| untick',JSON.stringify(nt2),'sx',sx,'axe',v.length?v:'none');
if(w===390)await q.locator('.xs-ready').screenshot({path:process.argv[2]+'/ready-'+(/ar/.test(u)?'ar':'en')+'.png'});await q.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
