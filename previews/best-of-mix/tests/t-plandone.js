const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const lab=await p.textContent('.pdonel');await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-10';d.dispatchEvent(new Event('change',{bubbles:true}))});await p.click('[data-pshow]');const d0=await p.$$eval('.pdates li',x=>x.length);
await p.click('[data-pask]');const n0=await p.inputValue('#nt');
await p.selectOption('[data-pdone]','2');await p.waitForTimeout(200);const d1=await p.$$eval('.pdates li',x=>x.map(e=>e.textContent));const st=await p.$eval('.pdates',o=>o.start);const n1=await p.inputValue('#nt');const bt=await p.textContent('.pplan button');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.pplan'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,lab,'| dates',d0,'->',d1.length,'start',st,d1[0],'\n n0:',JSON.stringify(n0),'\n n1:',JSON.stringify(n1),'| btn',bt,'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
