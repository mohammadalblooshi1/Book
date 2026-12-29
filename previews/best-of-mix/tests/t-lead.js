const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const leads=await p.$$eval('[data-serves]',x=>x.map(b=>b.dataset.serves+':'+b.dataset.sn+'/'+b.dataset.lead));
await p.fill('[data-svg]','20');await p.locator('[data-serves]').nth(0).click();await p.waitForTimeout(150);const noDate=await p.textContent('.psvlead');
const today=new Date().toISOString().slice(0,10);await p.evaluate(v=>{const d=document.getElementById('dt');d.value=v;d.dispatchEvent(new Event('change',{bubbles:true}));const t=document.getElementById('tm');t.value='23:00';t.dispatchEvent(new Event('change',{bubbles:true}))},today);await p.waitForTimeout(150);
const soon=await p.textContent('.psvlead');const note=await p.inputValue('#nt');
const far=new Date(Date.now()+5*864e5).toISOString().slice(0,10);await p.evaluate(v=>{const d=document.getElementById('dt');d.value=v;d.dispatchEvent(new Event('change',{bubbles:true}))},far);await p.waitForTimeout(150);const ok=await p.textContent('.psvlead');const note2=await p.inputValue('#nt');
await p.locator('[data-serves]').nth(2).click();await p.waitForTimeout(100);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-serves',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,leads,'\n nodate:',noDate,'\n soon:',soon,'\n note:',JSON.stringify(note),'\n far:',JSON.stringify(ok),'note2:',JSON.stringify(note2),'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
