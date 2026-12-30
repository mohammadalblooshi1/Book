const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
const setDT=(p,d,t)=>p.evaluate(([d,t])=>{const a=document.getElementById('dt'),b=document.getElementById('tm');a.value=d;a.dispatchEvent(new Event('change',{bubbles:true}));b.value=t;b.dispatchEvent(new Event('change',{bubbles:true}))},[d,t]);
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const btn=await p.$$eval('[data-speed]',bs=>bs.map(b=>b.dataset.speed+' dd='+b.dataset.dd+' cut='+b.dataset.cut));
await setDT(p,'2027-01-07','09:00');await p.click('[data-speed="Express"]');const r1=await p.$eval('#pspr',e=>e.innerText.replace(/\n/g,' | '));const rd1=await p.inputValue('#pcrd').catch(()=>'-');
await setDT(p,'2027-01-07','14:00');const r2=await p.$eval('#pspr',e=>e.innerText.replace(/\n/g,' | '));const rd2=await p.inputValue('#pcrd').catch(()=>'-');
await p.click('[data-speed="Standard"]');const r3=await p.$eval('#pspr',e=>e.innerText.replace(/\n/g,' | '));const note=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-speed'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,btn,'\n express 9:00:',r1,'ret',rd1,'\n express 14:00:',r2,'ret',rd2,'\n standard:',r3,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
