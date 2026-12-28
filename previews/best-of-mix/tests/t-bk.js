const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1280,height:900}});await p.goto('http://localhost:3330/builder.html');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(1000);
await p.fill('#bName','Glow Salon');await p.fill('#bType','Beauty salon');await p.fill('#bServices','Haircut - 45 min');await p.fill('#bHours',process.argv[3]||'Daily 9:00–21:00');await p.fill('#bPhone','+971500000000');
await p.click('#buildBtn');await p.waitForTimeout(2000);const html=await p.evaluate(()=>document.getElementById('frame').srcdoc);
fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test.html',html);fs.writeFileSync('/home/user/phoniexintelligence/public/_bk-test-ar.html',html.replace(/<html[^>]*>/,'<html lang="ar" dir="rtl">'));
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
for(const l of ['en','ar'])for(const w of [390,1280]){const ctx=await b.newContext({viewport:{width:w,height:900},timezoneId:'Asia/Dubai'});
await ctx.addInitScript(l=>{try{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')}catch(e){}},l);
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://localhost:3330/_bk-test'+(l==='ar'?'-ar':'')+'.html');await q.waitForTimeout(500);
await q.click('.stp[data-st="1"] [data-next]');await q.waitForTimeout(300);
await q.locator('.pkd [data-d]:not([disabled]):not([aria-disabled=true])').nth(1).click();await q.waitForTimeout(200);
const h0=await q.$eval('#pkBk',e=>e.hidden);await q.locator('.pkt [data-t]').nth(2).click();await q.waitForTimeout(150);
await q.click('[data-bkadd]');await q.waitForTimeout(100);const mode=await q.$eval('.pkt',e=>e.classList.contains('bkmode'));await q.locator('.pkt [data-t]').nth(2).click();await q.waitForTimeout(100);const nsame=await q.$$eval('.pkbo li',x=>x.length);
await q.click('[data-bkadd]');await q.locator('.pkt [data-t]').nth(5).click();await q.waitForTimeout(100);
await q.locator('.pkd [data-d]:not([disabled]):not([aria-disabled=true])').nth(2).click();await q.waitForTimeout(150);await q.click('[data-bkadd]');await q.locator('.pkt [data-t]').nth(0).click();await q.waitForTimeout(150);
const main=await q.$eval('#tm',e=>e.value);const li=await q.$$eval('.pkbo li bdi',x=>x.map(e=>e.textContent));const addLeft=await q.$('[data-bkadd]');const nt=await q.$eval('#nt',e=>e.value);
await q.click('[data-bkx="0"]');await q.waitForTimeout(100);const nt2=await q.$eval('#nt',e=>e.value);
if(w===390){await q.click('[data-bkadd]');await q.waitForTimeout(100);await q.locator('.pk').screenshot({path:process.argv[2]+'/bk-'+l+'.png'});await q.click('[data-bkadd]')}
const n0=h0,mb=mode,n1=nsame,foc=main,sel=JSON.stringify(li)+' addLeft:'+!!addLeft+' NOTE:'+JSON.stringify(nt)+' AFTER-REMOVE:'+JSON.stringify(nt2),n2='',n3='';
const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run('.pk',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(l,w,'hiddenAtStart',n0,'bkmode',mb,'sameAsMainIgnored',n1===0,'main',foc,'|',sel,'sx',sx,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
