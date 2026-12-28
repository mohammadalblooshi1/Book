const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const pages=[];
for(const l of ['en','ar']){const ctx=await b.newContext({viewport:{width:390,height:900},timezoneId:'Asia/Dubai'});
await ctx.addInitScript(l=>{try{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')}catch(e){}},l);
for(const u of pages){const q=await ctx.newPage();q.on('pageerror',e=>errs.push(l+' '+u+': '+e.message));await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(900);const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(sx>1)errs.push(l+' '+u+' sideways '+sx);await q.close()}
// booking flow end to end
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(l+' booking: '+e.message));await q.addInitScript(()=>{window.open=u=>{window.__wa=u;return null}});await q.clock.install({time:new Date('2026-12-27T09:02:00+04:00')});await q.goto('http://localhost:3330/_bk-test'+(l==='ar'?'-ar':'')+'.html');await q.waitForTimeout(500);
await q.click('.stp[data-st="1"] [data-next]');await q.waitForTimeout(250);const hd=await q.$eval('#pkHead',e=>e.innerText);await q.click('.pkmore');await q.waitForTimeout(200);const nlit=await q.$$eval('.pkt [data-t] .lit',x=>x.length);const al=await q.$eval('.pkt [data-t="19:00"]',e=>e.getAttribute('aria-label'));await q.click('.pkt [data-t="19:00"]');await q.waitForTimeout(150);console.log(l,'head:',hd,'| lit buttons',nlit,'| aria',al);if(l==='en')await q.locator('.pkt').screenshot({path:process.argv[2]+'/lit-en.png'});
await q.locator('.stp[data-st="2"] [data-next]').click();await q.waitForTimeout(250);
await q.fill('#nm','Test Person');await q.fill('#ph','+971500000001');await q.locator('#f [type=submit]').click();await q.waitForTimeout(800);
const rp=await q.$eval('.ccpb',e=>e.innerText.replace(/\n/g,' | ')).catch(()=>'NO BLOCK');
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id+':'+x.nodes.length));
console.log(l,'card:',rp,'| axe',v.length?v:'none');if(l==='ar')await q.locator('.cc').screenshot({path:process.argv[2]+'/cc-lit-ar.png'});await ctx.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
