const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f,say] of [[1280,'_bk-test.html','I need to cancel my booking'],[390,'_bk-test-ar.html','ابا الغي موعدي'],[390,'_bk-test.html','cancel please'],[1280,'_bk-test-ar.html','بلغي الموعد']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__op=[];window.open=(u)=>{window.__op.push(u);return null}});
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.evaluate(()=>{const k=Object.keys(localStorage);});
await p.locator('.cbfab, .cbf, [aria-controls] .cb, button.cbfab').first().click().catch(async()=>{await p.evaluate(()=>{const fb=[...document.querySelectorAll('button')].find(x=>/chat|assistant|المساعد|اسأل/i.test(x.getAttribute('aria-label')||x.textContent));fb&&fb.click()})});
await p.waitForTimeout(300);await p.fill('.cbi input',say);await p.press('.cbi input','Enter');await p.waitForTimeout(500);
const c1=await p.$$eval('.cbc button',bs=>bs.map(b=>b.textContent));
await p.click('.cbc [data-a="cx"]');await p.waitForTimeout(300);const q=await p.$$eval('.cbb',bs=>bs[bs.length-1].textContent);const c2=await p.$$eval('.cbc button',bs=>bs.map(b=>b.textContent));
await p.click('.cbc [data-a="cxr:far"]');await p.waitForTimeout(300);const url=await p.evaluate(()=>decodeURIComponent((window.__op[0]||'').split('text=')[1]||''));
const small=await p.evaluate(()=>[...document.querySelectorAll('.cbc button')].filter(e=>{const r=e.getBoundingClientRect();return r.height<24}).length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.cbl')||document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n chips1:',c1,'\n ask:',q,'\n chips2:',c2,'\n wa:',url,'small',small,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
