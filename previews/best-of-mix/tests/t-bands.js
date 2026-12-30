const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const sec=await p.$eval('.xs-bands',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO SECTION');
await p.locator('[data-bands]').first().click();await p.waitForTimeout(200);await p.locator('[data-bands]').nth(1).click();await p.waitForTimeout(200);
const note=await p.inputValue('#nt');const pr=await p.$$eval('[data-bands]',x=>x.map(b=>b.getAttribute('aria-pressed')));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-bands',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.locator('.xs-bands').screenshot({path:S+'/bands-'+w+'.png'});
console.log(w,'\n section:',sec,'\n note:',JSON.stringify(note),pr,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
