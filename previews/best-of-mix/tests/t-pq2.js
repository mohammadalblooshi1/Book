const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await (await b.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/_bk-test.html');await p.waitForTimeout(800);
const fab=await p.$('.cbf, [data-cbopen], .cbfab');if(fab)await fab.click();await p.waitForTimeout(300);const inp=await p.$('.cbp input, .cbp textarea');
if(!inp){console.log('no chat input');await b.close();return}await inp.fill('What are your prices?');await inp.press('Enter');await p.waitForTimeout(800);
console.log(await p.$$eval('.cbp .cbb',x=>x.slice(-2).map(e=>e.innerText)),errs);await b.close()})();
