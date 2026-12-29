const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[1280,'en'],[390,'ar']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')},l);
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/room.html?demo=1');await p.waitForTimeout(500);
const t0=await p.evaluate(()=>PHX_whisper());await p.waitForTimeout(9000);const t1=await p.evaluate(()=>PHX_whisper());const left=await p.$eval('.wsp .left',e=>e.textContent);
await p.click('.wsp [data-tg="4"]');const t2=await p.evaluate(()=>PHX_whisper()[4]);const left2=await p.$eval('.wsp .left',e=>e.textContent);
await p.fill('.wsp input',l==='ar'?'موعد التسليم':'Delivery date');await p.press('.wsp input','Enter');const n=await p.evaluate(()=>PHX_whisper().length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.wsp',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);await p.locator('.wsp').screenshot({path:S+'/wsp-'+w+'.png'});
console.log(w,l,'\n start',JSON.stringify(t0),'\n after',JSON.stringify(t1),'\n left:',left,'\n manual',JSON.stringify(t2),left2,'\n count',n,'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
