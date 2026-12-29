const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(()=>{window.open=u=>({})});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const sec=await p.$eval('.xs-menuhours',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO SECTION');
await p.click('.stp[data-st="1"] [data-next]');await p.waitForTimeout(300);await p.locator('.pkd [data-d]:not([disabled]):not([aria-disabled=true])').nth(1).click({force:true});await p.waitForTimeout(300);await p.locator('.pkt [data-t="13:00"]').click();await p.waitForTimeout(300);
const nx=p.locator('.stp[data-st="2"] [data-next]');if(await nx.count())await nx.click();await p.fill('#nm','Test');await p.fill('#ph','0500000000');await p.evaluate(()=>document.getElementById('f').requestSubmit());await p.waitForTimeout(600);
const card=await p.$eval('.ccmenu',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO CARD');const day=await p.inputValue('#dt'),tm=await p.inputValue('#tm');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('#ok',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,'section:',sec,'\n',day,tm,'card:',card,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
