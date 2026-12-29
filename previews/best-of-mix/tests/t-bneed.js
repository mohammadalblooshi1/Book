const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(()=>{window.__wa=[];window.open=u=>{window.__wa.push(u);return {}}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const grp=await p.$eval('.bneed',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO GROUP');
await p.locator('[data-access]').nth(1).click();await p.click('[data-bn="lift"]');await p.click('[data-bn="pass"]');await p.click('[data-bn="park"]');await p.click('[data-bn="park"]');
await p.click('.stp[data-st="1"] [data-next]');await p.waitForTimeout(300);await p.locator('.pkd [data-d]:not([disabled]):not([aria-disabled=true])').nth(1).click({force:true});await p.waitForTimeout(300);await p.locator('.pkt [data-t]').first().click();await p.waitForTimeout(300);
const nx=p.locator('.stp[data-st="2"] [data-next]');if(await nx.count())await nx.click();await p.fill('#nm','Test');await p.fill('#ph','0500000000');const note=await p.inputValue('#nt');await p.evaluate(()=>document.getElementById('f').requestSubmit());await p.waitForTimeout(700);
const msg=await p.$eval('.bmsg',e=>e.innerText).catch(()=>'NO MSG');await p.click('.bmsg [data-bm="w"]').catch(()=>{});const wa=await p.evaluate(()=>window.__wa.filter(u=>u.indexOf('wa.me/?')>0).map(decodeURIComponent));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run({include:['.bneed','#ok']},{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.locator('.bmsg').screenshot({path:S+'/bmsg-'+w+'.png'}).catch(()=>{});
console.log(w,'\n group:',grp,'\n note:',JSON.stringify(note),'\n msg:',msg,'\n wa:',wa.length,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
