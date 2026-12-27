const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(800);
await p.fill('#bName','Sparkle Clean');await p.fill('#bType','Appliance repair');await p.fill('#bServices','Table - 90 min');await p.fill('#bHours','Daily 9-23');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(1500);
const fit=await p.$$eval('#sFit button',x=>x.map(e=>e.dataset.sadd));console.log('fit has workon:',fit.includes('workon'));
await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
await p.click('[data-sadd="workon"]');await p.fill('#sBody','Samsung / سامسونج\nLG\nBosch – ask first\nDyson – we do not');await p.click('#sOk');await p.waitForTimeout(300);

const h=await p.evaluate(()=>document.getElementById('frame').srcdoc);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test.html',h);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test-ar.html',h.replace('<html lang="en"','<html lang="ar" dir="rtl"'));
for(const [u,w] of [['_bk-test.html',390],['_bk-test-ar.html',390],['_bk-test.html',1280],['_bk-test-ar.html',1280]]){const q=await b.newPage({viewport:{width:w,height:900}});q.on('pageerror',e=>errs.push(e.message));
await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(600);
const cards=await q.$$eval('.xs-workon [data-wbr]',x=>x.map(e=>e.className));const mut='';
const R=[];for(const v of ['samsung','سامسونج','bosch','Dyson','Miele SN 12345678']){await q.fill('#pbq',v);await q.waitForTimeout(60);R.push(v+'→'+await q.$eval('#pbres',e=>e.className.replace('pares ','')+' '+e.textContent));}const n0=R.join(' || ');
await q.fill('#pbq','lg');await q.waitForTimeout(60);const bv=await q.$$eval('.xs-workon .hit',x=>x.length);
const nt=await q.$eval('#nt',e=>e.value);await q.fill('#pbq','');await q.waitForTimeout(60);const nt2=await q.$eval('#nt',e=>e.value);
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.xs-workon']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const t=await q.$eval('.xs-workon h2',e=>e.textContent);
console.log(u,w,'h2',t,'|',JSON.stringify(cards),mut,'| fallback on No',JSON.stringify(n0),'| pressed',JSON.stringify(bv),'| note',JSON.stringify(nt),'| No→Yes',JSON.stringify(nt2),'sx',sx,'axe',v.length?v:'none');
if(w===390)await q.locator('.xs-workon').screenshot({path:process.argv[2]+'/wbr-'+(/ar/.test(u)?'ar':'en')+'.png'});await q.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
