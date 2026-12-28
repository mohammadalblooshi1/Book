const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,en] of [[390,false],[1280,true]]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/home.html');await p.waitForTimeout(1000);
if(en){const t=await p.$('#langBtn,[data-lang-toggle],.lang');if(t)await t.click();await p.waitForTimeout(500)}
const w1=await p.$eval('#forW',e=>e.textContent);await p.waitForTimeout(2700);const w2=await p.$eval('#forW',e=>e.textContent);
await p.locator('.forrot').screenshot({path:S+'/forrot-'+w+'.png'});
await p.locator('#h-story').scrollIntoViewIfNeeded();for(let k=0;k<8;k++){await p.mouse.wheel(0,350);await p.waitForTimeout(250)}await p.waitForTimeout(900);
const em=await p.evaluate(()=>{const e=document.querySelector('.embdot'),on=document.querySelector('.st.on');return {top:e.style.top,step:on&&on.dataset.s}});
await p.locator('.story').screenshot({path:S+'/ember-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(['#h-story','.forrot'].map(s=>document.querySelector(s)),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>n.target+' '+(n.any[0]||{}).message)));
console.log(w,'lang',await p.evaluate(()=>document.documentElement.lang),'word',w1,'->',w2,'ember',JSON.stringify(em),'axe',v.length?v:'none','sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close()}
console.log('errors',errs);await b.close()})();
