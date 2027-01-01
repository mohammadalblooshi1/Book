const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const t0=await p.$$eval('[data-crs]',x=>x.map(e=>e.textContent));
await p.click('[data-crs]:nth-of-type(1)',{strict:false}).catch(()=>{});const all=await p.$$('[data-crs]');await all[0].click();await all[2].click();
const t1=await p.$$eval('[data-crs]',x=>x.map(e=>e.textContent));const r=await p.textContent('#pcrsr');const note=(await p.inputValue('#nt')).split('\n');
await all[0].click();const n2=(await p.inputValue('#nt')).split('\n');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pcrs',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,t0,'\n ',t1,'\n ',r,'\n ',note,'\n after undo',n2,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
