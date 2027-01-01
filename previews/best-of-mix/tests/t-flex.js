const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-01T10:00:00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-03';d.dispatchEvent(new Event('change',{bubbles:true}))});
const mainDis=await p.$eval('[data-fld="2027-01-03"]',e=>e.disabled);
for(const k of ['2027-01-05','2027-01-02','2027-01-06','2027-01-07','2027-01-08','2027-01-09'])await p.click(`[data-fld="${k}"]`).catch(()=>{});
const np=await p.$$eval('[data-fld][aria-pressed=true]',x=>x.length);const dis=await p.$$eval('[data-fld]:disabled',x=>x.length);
await p.click('[data-flp="e"]');const note=await p.inputValue('#nt');const r=await p.textContent('#pflxr');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-05';d.dispatchEvent(new Event('change',{bubbles:true}))});const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pflx',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id+' '+x.nodes.length));
console.log(w,f,'mainDis',mainDis,'picked',np,'disabled',dis,'\n',r,'\n note',JSON.stringify(note),'\n after main=5th',JSON.stringify(n2),'\n sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
