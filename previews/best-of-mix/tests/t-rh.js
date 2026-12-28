const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[1280,'en'],[390,'ar']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')},l);
await p.goto('http://localhost:3330/builder.html?name=Noor%20Salon&type=Salon&city=Dubai&svc=Haircut%20-%2080%20AED%0ANails%20-%2060%20AED&hours=10:00-22:00');await p.waitForTimeout(1500);
await p.evaluate(()=>document.getElementById('bMore').open=true);await p.fill('#bPolicy','Free cancellation up to 24 hours before');await p.click('#buildBtn');await p.waitForTimeout(2500);if(w<800){await p.click('#tEdit');await p.waitForTimeout(400)}
await p.click('#rhBtn');await p.waitForTimeout(400);const r=await p.evaluate(()=>({sum:document.querySelector('#rhBox .rhs b').textContent,ok:[...document.querySelectorAll('.rhq.ok b')].map(x=>x.textContent),gap:[...document.querySelectorAll('.rhq.gap b')].map(x=>x.textContent),btn:document.getElementById('rhBtn').textContent}));
await p.locator('#rhBox').screenshot({path:S+'/rh-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('#rhBox',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.locator('.rhq.gap .rhfix').first().click();await p.waitForTimeout(400);const foc=await p.evaluate(()=>document.activeElement.id);
await p.locator('.rhq.gap .rhfix').nth(0).isVisible().catch(()=>false);
console.log(w,l,JSON.stringify(r),'axe',v.length?v:'none','fix focus:',foc,'sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close()}
console.log('errors',errs);await b.close()})();
