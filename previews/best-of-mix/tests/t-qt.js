const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[1280,'en'],[390,'ar']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')},l);
await p.goto('http://localhost:3330/builder.html?name=Noor%20Salon&type=Salon&city=Dubai&svc=Haircut%20-%2080%20AED&hours=10:00-22:00');await p.waitForTimeout(1500);
await p.click('#buildBtn');await p.waitForTimeout(2500);if(w<800){await p.click('#tEdit');await p.waitForTimeout(400)}
await p.click('#qtBtn');await p.waitForTimeout(300);const m0=await p.inputValue('#qtOut');
await p.click('#qtBox [data-k="d"][data-v="3"]');await p.click('#qtBox [data-k="p"][data-v="2"]');await p.fill('#qtPerk',l==='ar'?'قهوة علينا':'Coffee on us');await p.click('#qtMk');await p.waitForTimeout(2500);
const m1=await p.inputValue('#qtOut');await p.click('#qtBox [data-k="tone"][data-v="1"]');await p.click('#qtBox [data-k="lg"][data-v="2"]');const m2=await p.inputValue('#qtOut');
await p.locator('#qtBox').screenshot({path:S+'/qt-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('#qtBox',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
const cut=x=>x.replace(/https?:\S+/g,'<LINK>').replace(/\n/g,' / ');console.log(w,l,'\n m0:',cut(m0),'\n m1:',cut(m1),'\n m2:',cut(m2),'\n axe',v.length?v:'none','sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close()}
console.log('errors',errs);await b.close()})();
