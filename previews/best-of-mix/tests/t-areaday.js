const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f,q] of [[1280,'_bk-test.html','jlt'],[390,'_bk-test-ar.html','أبراج بحيرات'],[390,'_bk-test.html','marina']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.fill('#paq',q);await p.waitForTimeout(300);
const r=await p.evaluate(()=>({res:document.getElementById('pares').textContent,zd:(document.getElementById('pazd')||{}).textContent||'',days:window.PHX_areaDays,marked:[...document.querySelectorAll('button.z-area')].map(b=>new Date(b.dataset.d).getDay()),note:document.getElementById('nt').value}));
// move calendar a step if a next button exists, check marks persist
const nb=await p.$('[data-mnext],.pkmn-next,button[aria-label*="Next month"]');if(nb){await nb.click();await p.waitForTimeout(200)}const after=await p.$$eval('button.z-area',x=>x.length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.screenshot({path:S+'/areaday-'+w+q.length+'.png',fullPage:true});
console.log(w,q,JSON.stringify(r),'afterNav',after,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
