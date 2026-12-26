const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(800);
await p.fill('#bName','Shine Garage');await p.fill('#bType','Car detailing and tint garage');await p.fill('#bServices','Table - 90 min');await p.fill('#bHours','Daily 9-23');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(1500);
const fit=await p.$$eval('#sFit button',x=>x.map(e=>e.dataset.sadd));console.log('fit has vehicle:',fit.includes('vehicle'));
await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
await p.click('[data-sadd="vehicle"]');await p.fill('#sBody','Saloon or SUV – we do\nكهربا أو هايبرد – اسألونا أول\nMotorbike – we don\'t');await p.click('#sOk');await p.waitForTimeout(300);

const h=await p.evaluate(()=>document.getElementById('frame').srcdoc);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test.html',h);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test-ar.html',h.replace('<html lang="en"','<html lang="ar" dir="rtl"'));
for(const [u,w] of [['_bk-test.html',390],['_bk-test-ar.html',390],['_bk-test.html',1280],['_bk-test-ar.html',1280]]){const q=await b.newPage({viewport:{width:w,height:900}});q.on('pageerror',e=>errs.push(e.message));
await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(600);
const cards=await q.$$eval('.xs-vehicle .pwh',x=>x.map(e=>e.dataset.vehicle+'='+e.dataset.rule));
await q.locator('.xs-vehicle .pwh').nth(1).click();await q.locator('.xs-vehicle .pwh').nth(0).click();await q.waitForTimeout(150);
await q.locator('.xs-vehicle .pwh').nth(2).click();await q.waitForTimeout(100);const hn=await q.$eval('.pvhint',e=>e.className+':'+e.textContent);await q.locator('.xs-vehicle .pwh').nth(1).click();await q.waitForTimeout(100);const ha=await q.$eval('.pvhint',e=>e.className+':'+e.textContent);await q.locator('.xs-vehicle .pwh').nth(0).click();await q.waitForTimeout(100);const hy=await q.$eval('.pvhint',e=>e.className+':'+e.textContent);console.log('hints',JSON.stringify([hn,ha,hy]));
const nt=await q.$eval('#nt',e=>e.value);await q.locator('.xs-vehicle .pwh').nth(1).click();await q.waitForTimeout(150);const nt2=await q.$eval('#nt',e=>e.value);
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.xs-vehicle']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const t=await q.$eval('.xs-vehicle h2',e=>e.textContent);
console.log(u,w,'h2',t,'|',JSON.stringify(cards),'| note',JSON.stringify(nt),'| untick',JSON.stringify(nt2),'sx',sx,'axe',v.length?v:'none');
if(w===390)await q.locator('.xs-vehicle').screenshot({path:process.argv[2]+'/veh-'+(/ar/.test(u)?'ar':'en')+'.png'});await q.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
