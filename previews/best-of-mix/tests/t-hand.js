const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [l,w] of [['en',1280],['ar',390]]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2');window.__wa=[];window.open=u=>{window.__wa.push(u);return {}}},l);
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/handover.html');await p.waitForTimeout(300);
await p.fill('#who','Sara');await p.fill('#ref','Rental 12');await p.click('[data-z=front]');await p.click('[data-z=wheels]');await p.setInputFiles('#pf',S+'/p.png');await p.waitForTimeout(200);
const before=await p.inputValue('#rp');
await p.click('[data-st=after]');await p.fill('#who','Sara');await p.fill('#ref','Rental 12');await p.click('[data-z=front]');await p.click('[data-z=left]');await p.waitForTimeout(100);
const after=await p.evaluate(()=>window.PHX_handover);const cmp=await p.textContent('#cmp');await p.click('#wa');
await p.click('[data-what=home]');const zones=await p.$$eval('.zn',x=>x.length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.screenshot({path:S+'/hand-'+l+'.png',fullPage:true});
console.log(l,w,'\nBEFORE:\n'+before+'\nAFTER diff',JSON.stringify(after.diff),'\ncmp:',cmp,'\nAFTER:\n'+after.out,'\nwa',await p.evaluate(()=>window.__wa.length),'zones',zones,'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
