const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const n=await p.$$eval('.pgbench',x=>x.length);const t0=await p.textContent('.pgbench');await p.click('.pgbench');const t1=await p.textContent('.pgbench');
const note=(await p.inputValue('#nt')).split('\n');await p.locator('.pgj:not([disabled])').first().click();const note2=(await p.inputValue('#nt')).split('\n');
const h=await p.$eval('.pgbench',e=>e.getBoundingClientRect().height);const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pgames',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,n,t0,'→',t1,'\n ',note,'\n with join',note2,'h',h,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
