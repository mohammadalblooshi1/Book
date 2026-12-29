const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[1280,'en'],[390,'ar']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2');window.__wa=[];window.open=u=>{window.__wa.push(u);return {}}},l);
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/onway.html');await p.waitForTimeout(500);
await p.click('#mk');const er=await p.textContent('#er');
await p.fill('#bz',l==='ar'?'كلين هوم':'Clean Home');await p.fill('#cu','Sara');await p.fill('#ph','+971 50 000 0000');await p.click('[data-m="30"]');await p.fill('#who','Ali');await p.fill('#vw',l==='ar'?'زرقا نخلة':'Blue palm');await p.click('#mk');
const m=await p.textContent('#ms');await p.click('#wa');const wa=await p.evaluate(()=>window.__wa.map(u=>u.split('?')[0]));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.screenshot({path:S+'/onway-'+w+'.png',fullPage:true});
console.log(w,l,'empty err:',er,'\n msg:',m,'\n wa:',wa,'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
