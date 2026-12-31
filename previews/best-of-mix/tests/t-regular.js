const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const bt=await p.$$eval('[data-rgw]',x=>x.map(e=>e.textContent).join(' | '));await p.click('[data-rgw="3"]');const r0=await p.textContent('#pregr');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-10';d.dispatchEvent(new Event('change',{bubbles:true}));const t=document.getElementById('tm');if(t.tagName==='SELECT'&&!t.value&&t.options.length>1)t.selectedIndex=1;t.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(200);
const li=await p.$$eval('#pregd li',x=>x.map(e=>e.textContent));const r1=await p.textContent('#pregr');const note=await p.inputValue('#nt');
await p.click('[data-rgw="3"]');const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-regular'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,bt,'\n before day:',r0,'\n',li.join(' / '),'\n',r1,'\n note:',JSON.stringify(note),'\n off:',JSON.stringify(n2),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
