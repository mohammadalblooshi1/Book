const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-01T10:00:00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const at=await p.$eval('.pdec',e=>e.dataset.pre+'/'+e.dataset.post);const btns=await p.$$eval('[data-dcm]',x=>x.map(e=>e.textContent));
await p.click('[data-dcm="90"]');
await p.evaluate(()=>{const t=document.getElementById('tm');if(t.tagName==='SELECT'){const o=[...t.options].find(o=>o.value==='18:00')||t.options[4];t.value=o.value}else t.value='18:00';t.dispatchEvent(new Event('change',{bubbles:true}))});
const r=await p.textContent('#pdecr');const note=await p.inputValue('#nt');
await p.click('[data-dcm="0"]');const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const h=await p.$eval('[data-dcm="60"]',e=>e.getBoundingClientRect().height);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pdec',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,at,JSON.stringify(btns),'\n',r,'\n note',JSON.stringify(note),'\n cleared',JSON.stringify(n2),'sx',sx,'h',h,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
