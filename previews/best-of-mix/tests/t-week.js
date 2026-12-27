const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const errs=[];
const AX=fs.readFileSync(process.argv[2]+'/axe/node_modules/axe-core/axe.min.js','utf8');
const pages=[];
for(const l of ['en','ar']){const ctx=await b.newContext({viewport:{width:390,height:900},timezoneId:'Asia/Dubai'});
await ctx.addInitScript(l=>{try{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')}catch(e){}},l);
for(const u of pages){const q=await ctx.newPage();q.on('pageerror',e=>errs.push(l+' '+u+': '+e.message));await q.goto('http://localhost:3330/'+u);await q.waitForTimeout(900);const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(sx>1)errs.push(l+' '+u+' sideways '+sx);await q.close()}
// booking flow end to end
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(l+' booking: '+e.message));await q.addInitScript(()=>{window.open=u=>{window.__wa=u;return null}});await q.clock.install({time:new Date('2026-12-27T09:02:00+04:00')});await q.goto('http://localhost:3330/_bk-test'+(l==='ar'?'-ar':'')+'.html');await q.waitForTimeout(500);
await q.click('.stp[data-st="1"] [data-next]');await q.waitForTimeout(250);await q.locator('.pkt [data-t]').nth(3).click();await q.waitForTimeout(150);await q.click('[data-wkon]');await q.waitForTimeout(100);await q.click('[data-wkn="6"]');await q.waitForTimeout(100);const wl=await q.$$eval('.pkwl li',x=>x.map(e=>e.className+':'+e.textContent));const foc=await q.evaluate(()=>document.activeElement.dataset.wkn);
await q.addScriptTag({content:AX});const v1=await q.evaluate(async()=>(await axe.run(document.querySelector('.pk'),{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id+':'+x.nodes.length));const sx=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);console.log(l,'weeks:',wl.length,wl[0],'..',wl[5],'| focus',foc,'| picker axe',v1.length?v1:'none','| sx',sx);if(l==='ar')await q.locator('#pkWk').screenshot({path:process.argv[2]+'/wk-ar.png'});
await q.locator('.stp[data-st="2"] [data-next]').click();await q.waitForTimeout(250);
await q.fill('#nm','Test Person');await q.fill('#ph','+971500000001');await q.locator('#f [type=submit]').click();await q.waitForTimeout(800);
const mv=decodeURIComponent((await q.evaluate(()=>window.__wa||'')).split('text=')[1]||'');console.log(l,'wa weekly line:',mv.split('\n').find(x=>/Every|كل /.test(x))||'NONE','| notes after:',JSON.stringify(await q.$eval('#nt',e=>e.value)));const card=await q.evaluate(()=>{const c=document.querySelector('.cch');return c?c.closest('section,div').innerText.replace(/\s+/g,' ').slice(0,400):'NO CARD'});
await q.addScriptTag({content:AX});const v=await q.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id+':'+x.nodes.length));
console.log(l,'card:',card,'| axe',v.length?v:'none');if(l==='ar')await q.locator('.cc').screenshot({path:process.argv[2]+'/cc-ar.png'});await ctx.close()}
console.log('errors',errs.filter(e=>!/localStorage|sandboxed/.test(e)));await b.close()})();
