const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const st=()=>p.$$eval('[data-space]',x=>x.map(b=>b.closest('.pspace').querySelector('b').textContent+': '+b.textContent+(b.getAttribute('aria-disabled')?' [off]':'')));
const r=[];for(const d of ['2026-12-29','2026-12-30','2027-01-01']){await p.evaluate(d=>{const e=document.getElementById('dt');e.value=d;e.dispatchEvent(new Event('change'))},d);r.push(d+' '+JSON.stringify(await st()))}
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pspaces',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,'\n'+r.join('\n'),'\naxe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
