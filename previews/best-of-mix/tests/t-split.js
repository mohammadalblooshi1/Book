const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const at=await p.$eval('.pspl',e=>e.dataset.amt+' '+e.dataset.cur+' max '+e.dataset.max);const nop=await p.$$eval('#psplc option',x=>x.length);
await p.selectOption('#psplc','3');const r=await p.textContent('#psplr');const note=await p.inputValue('#nt');
await p.selectOption('#psplc','1');const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pspl',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,at,'opts',nop,'\n',r,'\n note',JSON.stringify(note),'cleared',JSON.stringify(n2),'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
