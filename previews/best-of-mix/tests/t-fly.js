const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900},timezoneId:'Asia/Dubai'});const p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-02T10:00:00+04:00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const lab=await p.textContent('.pfly label');
await p.fill('#pflyd','2027-01-14');const r0=await p.textContent('#pflyr');
await p.$eval('#dt',e=>{e.value='2027-01-10';e.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(100);
const r1=await p.textContent('#pflyr');const n1=(await p.inputValue('#nt')).split('\n').filter(x=>/Travelling|مسافر/.test(x));
await p.fill('#pflyd','2027-01-30');const r2=await p.textContent('#pflyr');
await p.fill('#pflyd','2027-01-05');const r3=await p.textContent('#pflyr');
await p.fill('#pflyd','2027-01-14');
if(w===390)await (await p.$('.xs-after')).screenshot({path:S+'/fly'+f+'.png'});
const h=await p.$eval('#pflyd',e=>e.getBoundingClientRect().height);const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-after',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,lab,'\n r0',r0,'\n r1',r1,'\n n1',n1,'\n r2',r2,'\n r3',r3,'\n h',h,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
