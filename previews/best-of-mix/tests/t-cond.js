const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(800);
await p.fill('#bName','Sparkle Clean');await p.fill('#bType','Home cleaning and maids');await p.fill('#bServices','Table - 90 min');await p.fill('#bHours','Daily 9-23');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(1500);
const fit=await p.$$eval('#sFit button',x=>x.map(e=>e.dataset.sadd));console.log('fit has condition:',fit.includes('condition'));
await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
await p.click('[data-sadd="condition"]');await p.fill('#sBody','Drives fine – we book you in\nWarning light on – tell us which light\nCannot be driven – we can come to you\nSign: squeal, knock, shake\nWhen: braking, turning, cold start\nالحين: يزيد، نفس الشي');await p.click('#sOk');await p.waitForTimeout(300);

const h=await p.evaluate(()=>document.getElementById('frame').srcdoc);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test.html',h);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test-ar.html',h.replace('<html lang="en"','<html lang="ar" dir="rtl"'));
for(const [u,w] of [['_bk-test.html',390],['_bk-test-ar.html',390],['_bk-test.html',1280],['_bk-test-ar.html',1280]]){const q=await b.newPage({viewport:{width:w,height:900}});q.on('pageerror',e=>errs.push(e.message));
await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(600);
const cards=await q.$$eval('.xs-condition .pwh, .xs-condition [data-csig]',x=>x.map(e=>e.textContent.trim().slice(0,22)));const mut='';
await q.click('.xs-condition [data-csig="knock"]');await q.click('.xs-condition [data-csig="braking"]');await q.click('.xs-condition [data-csig="يزيد"]');const n0='lead:'+await q.$eval('.pcsig p',e=>e.textContent);
const bv=await q.$$eval('.xs-condition [aria-pressed=true]',x=>x.length);
const nt=await q.$eval('#nt',e=>e.value);await q.click('.xs-condition [data-csig="knock"]');await q.click('.xs-condition .pwh');const nt2=await q.$eval('#nt',e=>e.value);
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run({include:[['.xs-condition']]},{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
const t=await q.$eval('.xs-condition h2',e=>e.textContent);
console.log(u,w,'h2',t,'|',JSON.stringify(cards),mut,'| fallback on No',JSON.stringify(n0),'| pressed',JSON.stringify(bv),'| note',JSON.stringify(nt),'| No→Yes',JSON.stringify(nt2),'sx',sx,'axe',v.length?v:'none');
if(w===390)await q.locator('.xs-condition').screenshot({path:process.argv[2]+'/cond-'+(/ar/.test(u)?'ar':'en')+'.png'});await q.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
