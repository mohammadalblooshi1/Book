const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const h0=await p.$eval('#pregaw',e=>e.hidden);
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-10';d.dispatchEvent(new Event('change',{bubbles:true}));const t=document.getElementById('tm');if(t.tagName==='SELECT'){t.selectedIndex=1}else t.value='10:00';t.dispatchEvent(new Event('change',{bubbles:true}))});
await p.click('[data-rgw="2"]');const h1=await p.$eval('#pregaw',e=>e.hidden);
await p.click('#pregaw summary');
await p.evaluate(()=>{for(const [i,v] of [['prega','2027-01-20'],['pregz','2027-02-10']]){const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}});
const ds=await p.$$eval('#pregd li',x=>x.map(e=>e.textContent));const r=await p.textContent('#pregr');const note=(await p.inputValue('#nt')).split('\n').filter(x=>/Regular|موعد ثابت/.test(x));
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.preg',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,'hidden',h0,h1,ds,'\n ',r,'\n ',note,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
