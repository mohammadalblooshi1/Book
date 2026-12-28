const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[390,'ar'],[1280,'en']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/home.html');await p.waitForTimeout(900);
if(await p.evaluate(()=>document.documentElement.lang)!==l){await p.click('#lang2');await p.waitForTimeout(500)}
await p.locator('#h-night').scrollIntoViewIfNeeded();await p.waitForTimeout(2600);await p.locator('#h-night').screenshot({path:S+'/night-'+w+'.png'});
await p.locator('.faq details').first().click();await p.waitForTimeout(300);await p.locator('#h-reach').screenshot({path:S+'/faq-'+w+'.png'});
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(['#h-night','#h-reach'].map(s=>document.querySelector(s)),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,await p.evaluate(()=>document.documentElement.lang),await p.$eval('#h-night h2',e=>e.textContent),'| open:',await p.$eval('.faq details[open] p',e=>e.textContent),'| axe',v.length?v:'none','sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close()}
console.log('errors',errs);await b.close()})();
