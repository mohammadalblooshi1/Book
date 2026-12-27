const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const l of ['en','ar']){const ctx=await b.newContext({viewport:{width:390,height:900},timezoneId:'Asia/Dubai'});await ctx.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')},l);
const q=await ctx.newPage();await q.clock.install({time:new Date('2026-12-27T09:02:00+04:00')});await q.goto('http://localhost:3330/_bk-test'+(l==='ar'?'-ar':'')+'.html');await q.waitForTimeout(500);
await q.click('.stp[data-st="1"] [data-next]');await q.waitForTimeout(250);await q.locator('.pkt [data-t]').nth(3).click();await q.waitForTimeout(200);
const r=await q.evaluate(()=>{const e=document.getElementById('pkSel');const t=document.querySelector('.pkt');return {top:t.getBoundingClientRect().bottom+scrollY}});
await q.locator('.pkt').evaluate(e=>e.scrollIntoView());await q.locator('.pk').screenshot({path:process.argv[2]+'/pk-'+l+'.png'});await ctx.close()}await b.close()})();
