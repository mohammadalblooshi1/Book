const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.open=(u)=>{window.__u=u;return null}});
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
if(!await p.$('.pdask')){console.log(w,f,'NO ASK');await c.close();continue}
await p.click('.pdask summary');await p.click('#pdaskb');const warn=await p.textContent('#pdaskr');
await p.locator('.pdiet [data-dstep="1"]').first().click();await p.locator('.pdiet [data-dstep="1"]').first().click();
await p.fill('#pdaskq','One of us has a sesame allergy, ID 784-1990-1234567-1');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-10';d.dispatchEvent(new Event('change',{bubbles:true}))});
await p.click('#pdaskb');const msg=decodeURIComponent((await p.evaluate(()=>window.__u||'')).split('text=')[1]||'');const r=await p.textContent('#pdaskr');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pdask',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,'\n warn',warn,'\n ',msg,'\n ',r,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
