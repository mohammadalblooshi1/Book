const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const adds=await p.$$eval('[data-hl]',x=>x.map(e=>e.dataset.add));
await p.click('[data-hl="2"]');const r1=await p.textContent('#phlnr');const note=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.phln',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,adds,'\n',r1,'\n note',JSON.stringify(note),'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
