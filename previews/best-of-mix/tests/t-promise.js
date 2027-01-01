const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-10';d.dispatchEvent(new Event('change',{bubbles:true}))});
const t=await p.$$eval('.pprom li',x=>x.map(e=>{const s=e.querySelector('.pprd');return s?s.textContent:'-'}));
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pprom',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,t,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
