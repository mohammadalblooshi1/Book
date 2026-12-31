const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f,say] of [[1280,'_bk-test.html','I need to cancel my booking'],[390,'_bk-test-ar.html','ابا الغي موعدي']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__op=[];window.open=(u)=>{window.__op.push(u);return null};for(const k of ['Glow Salon']){localStorage.setItem('phxb_last:/'+(location.pathname.split('/').pop())+':'+k,JSON.stringify({d:'2027-01-10',t:'10:00',s:'Haircut',ref:'GS-12'}))}});
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.locator('.cbf').first().click();await p.waitForTimeout(300);await p.fill('.cbi input',say);await p.press('.cbi input','Enter');await p.waitForTimeout(500);
await p.click('.cbc [data-a="cx"]');await p.waitForTimeout(300);const c2=await p.$$eval('.cbc [data-a]',bs=>bs.map(b=>b.dataset.a+'='+b.textContent));
await p.click('.cbc [data-a="cxp"]');await p.waitForTimeout(300);const u1=await p.evaluate(()=>decodeURIComponent(window.__op[0]||''));const q=await p.$$eval('.cbb',bs=>bs[bs.length-1].textContent);
await p.click('.cbc [data-a="cxpb"]');await p.waitForTimeout(300);const u2=await p.evaluate(()=>decodeURIComponent(window.__op[1]||''));
console.log(w,f,'\n chips:',c2.join(' | '),'\n friend:',u1,'\n say:',q,'\n owner:',u2);
const link=(u1.match(/(http:\/\/\S+#take=\S+)/)||[])[1];const p2=await c.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.goto(link);await p2.waitForTimeout(1200);
console.log(' taker:',await p2.inputValue('#dt'),await p2.inputValue('#tm'),await p2.inputValue('#sv'),JSON.stringify(await p2.inputValue('#nt')));await c.close()}
console.log('errors',errs);await b.close()})();
