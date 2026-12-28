const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const r0=await p.$$eval('[data-space]',x=>x.map(b=>b.textContent+(b.getAttribute('aria-disabled')?'[off]':'')));
await p.click('[data-space][aria-disabled=true]',{force:true});const nt0=await p.inputValue('#nt');await p.locator('[data-space]').nth(2).click();await p.waitForTimeout(200);const nt1=await p.inputValue('#nt');
const q=await ctx.newPage();await q.goto('http://localhost:3330/'+f);await q.waitForTimeout(800);const badge=await q.$$eval('.plast',x=>x.map(e=>e.textContent+' @ '+e.closest('.pspace').querySelector('b').textContent));
await q.locator('.pspaces').screenshot({path:S+'/spot-'+w+'.png'});await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run('.pspaces',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,JSON.stringify(r0),'\n off click adds note:',JSON.stringify(nt0),'| pick:',JSON.stringify(nt1),'\n return badge:',badge,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
