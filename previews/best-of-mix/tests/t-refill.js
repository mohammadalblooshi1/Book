const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const items=await p.$$eval('[data-rf]',x=>x.map(e=>e.dataset.rf));const ways=await p.$$eval('[data-rfw]',x=>x.map(e=>e.dataset.rfw));
const rf=await p.$$('[data-rf]');await rf[0].click();await rf[1].click();await p.locator('[data-rfw]').nth(1).click();
const r=await p.textContent('#prflr');const note=(await p.inputValue('#nt')).split('\n');const own=await p.textContent('.prfl .pownh');
if(w===390)await (await p.$('.prfl')).screenshot({path:S+'/refill'+f+'.png'});
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.prfl',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,items,ways,'\n ',r,'\n ',note,'\n ',own,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
