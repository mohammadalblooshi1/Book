const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const chips=await p.$$eval('[data-mt]',x=>x.map(e=>e.textContent+'>'+e.dataset.who));
await p.click('[data-mt="0"]');const r=await p.textContent('#pmatr');const note=await p.inputValue('#nt');
await p.click('[data-mt="0"]');const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pmat',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,chips,'\n',r,'\n note',JSON.stringify(note),'off',JSON.stringify(n2),'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
