const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const attrs=await p.$eval('.prte',e=>e.dataset.mm+'/'+e.dataset.gap);const btn=await p.$$eval('[data-rtp]',x=>x.map(e=>e.textContent).join(' | '));
await p.click('[data-rtp]:nth-of-type(2)');await p.click('[data-rtp]:nth-of-type(1)');const r0=await p.textContent('#prter');
await p.evaluate(()=>{const t=document.getElementById('tm');if(t.tagName==='SELECT'){t.selectedIndex=Math.min(4,t.options.length-1)}else t.value='17:00';t.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(200);
const li=await p.$$eval('#prtel li',x=>x.map(e=>e.textContent));const r1=await p.textContent('#prter');const note=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-route'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,attrs,btn,'\n',r0,'\n',li.join(' / '),'\n',r1,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
