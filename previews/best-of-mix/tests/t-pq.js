const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(()=>{window.__wa=[];window.open=u=>{window.__wa.push(u);return {}}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const svs=await p.$$eval('.svc',x=>x.map(c=>c.dataset.s+'='+c.querySelector('span').textContent));const opts=await p.$$eval('#sv option',x=>x.map(o=>o.value));
const s1=await p.evaluate(()=>{const b=document.querySelector('.pq');return b.hidden?'hidden':b.innerText});
await p.selectOption('#sv',opts[1]);await p.waitForTimeout(150);const s2=await p.$eval('.pq',b=>b.hidden?'hidden':b.innerText.replace(/\n+/g,' | '));
console.log('DBG',s2,svs,opts,await p.evaluate(()=>JSON.stringify({ph:(window.PHXB||{}).phone})));await p.click('.pq [data-pq]',{timeout:3000}).catch(()=>{});const wa=await p.evaluate(()=>window.__wa.map(decodeURIComponent));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.stp[data-st="1"]',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.locator('.stp[data-st="1"]').screenshot({path:S+'/pq-'+w+'.png'});
console.log(w,svs,'\n first:',s1,'\n on-request:',s2,'\n wa:',wa,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
