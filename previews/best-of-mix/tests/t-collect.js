const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const sec=await p.$eval('.xs-collect',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO SECTION');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-04';d.dispatchEvent(new Event('change',{bubbles:true}))});
await p.locator('[data-cola]').nth(0).click();const mid=await p.textContent('#pcres');await p.locator('[data-colb]').nth(2).click();await p.waitForTimeout(150);
const r1=await p.evaluate(()=>window.PHX_collect);const note=await p.inputValue('#nt');
await p.fill('#pcrd','2027-01-04');await p.dispatchEvent('#pcrd','change');await p.locator('[data-colb]').nth(0).click();await p.waitForTimeout(100);const warn=await p.textContent('#pcres');
await p.locator('.xs-collect').scrollIntoViewIfNeeded();await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-collect',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.locator('.xs-collect').screenshot({path:S+'/collect-'+w+'.png'});
console.log(w,'\n',sec,'\n mid:',mid,'\n',JSON.stringify(r1),'\n note',JSON.stringify(note),'\n same-day earlier:',warn,'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
