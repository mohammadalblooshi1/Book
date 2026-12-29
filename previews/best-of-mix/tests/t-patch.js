const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const opts=await p.$$eval('#sv option',x=>x.map(o=>o.value));const hc=opts.find(o=>/colour/i.test(o)),cut=opts.find(o=>/haircut/i.test(o));
await p.selectOption('#sv',cut);await p.waitForTimeout(150);const hid1=await p.$eval('#ppcard',e=>e.hidden);
await p.selectOption('#sv',hc);await p.waitForTimeout(150);
const t=new Date();const iso=t.toISOString().slice(0,10);await p.evaluate(v=>{const d=document.getElementById('dt');d.value=v;d.dispatchEvent(new Event('change',{bubbles:true}))},iso);await p.waitForTimeout(150);
const card=await p.$eval('#ppcard',e=>e.innerText.replace(/\n+/g,' | '));await p.click('[data-pp=need]');await p.waitForTimeout(100);const note=await p.inputValue('#nt');const st=await p.evaluate(()=>window.PHX_patch);
await p.locator('#ppcard').scrollIntoViewIfNeeded();await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-patch',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.locator('.xs-patch').screenshot({path:S+'/patch-'+w+'.png'});
console.log(w,'opts',opts,'haircut hides card:',hid1,'\n card:',card,'\n note',JSON.stringify(note),JSON.stringify(st),'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
