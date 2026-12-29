const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const sec=await p.$eval('.xs-makeup',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO SECTION');
await p.locator('[data-level="Improver"]').click();await p.waitForTimeout(150);const order=await p.$$eval('.pmku>li',x=>x.map(l=>l.dataset.mkl+(l.classList.contains('me')?'*':'')));
await p.locator('.pmkb').first().click();await p.waitForTimeout(200);const r=await p.evaluate(()=>window.PHX_makeup);const day=new Date(r.date+'T12:00').getDay();const note=await p.inputValue('#nt');
await p.locator('.xs-makeup').scrollIntoViewIfNeeded();await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-makeup',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.locator('.xs-makeup').screenshot({path:S+'/makeup-'+w+'.png'});
console.log(w,'\n',sec,'\n order',order,'\n pick',JSON.stringify(r),'weekday',day,'\n note',JSON.stringify(note),'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
