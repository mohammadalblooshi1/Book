const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-01T10:00:00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const dd=await p.$eval('.prdy',e=>e.dataset.days);
await p.fill('#prdyd','2027-01-30');const r1=await p.textContent('#prdyr');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-20';d.dispatchEvent(new Event('change',{bubbles:true}))});const r2=await p.textContent('#prdyr');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-10';d.dispatchEvent(new Event('change',{bubbles:true}))});const r3=await p.textContent('#prdyr');const note=await p.inputValue('#nt');
await p.fill('#prdyd','2027-01-05');const r4=await p.textContent('#prdyr');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.prdy',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,dd,'\n',r1,'\n',r2,'\n',r3,'\n note',JSON.stringify(note),'\n',r4,'\n sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
