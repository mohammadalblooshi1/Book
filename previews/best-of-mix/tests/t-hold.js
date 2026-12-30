const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const hh=await p.$eval('.pholdb',e=>e.dataset.hh).catch(()=>'NO');
await p.evaluate(()=>{document.getElementById('dt').value='';});
await p.click('[data-hold=hold]');const r0=await p.textContent('#pholdr');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-14';d.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(100);
const r1=await p.textContent('#pholdr');await p.click('[data-hold=next]');const r2=await p.textContent('#pholdr');const note=await p.inputValue('#nt');
const btns=await p.$$eval('.pholdb button',bs=>bs.map(b=>b.textContent+'='+b.getAttribute('aria-pressed')));
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-holddate'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'hh',hh,'\n r0:',r0,'\n r1:',r1,'\n r2:',r2,'\n btns:',btns,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
