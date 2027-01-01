const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const setD=async v=>p.evaluate(v=>{const d=document.getElementById('dt');d.value=v;d.dispatchEvent(new Event('change',{bubbles:true}))},v);
await p.locator('.pteam [data-team]').first().click();await setD('2027-01-08');await p.waitForTimeout(50);
const off=await p.$$eval('.pteam .poff',x=>x.map(e=>e.querySelector('b').textContent+':'+e.querySelector('.poffb').textContent));const warn=await p.textContent('.pteam + .pcbr');
await setD('2027-01-09');const off2=await p.$$eval('.pteam .poff',x=>x.length);const w2=await p.textContent('.pteam + .pcbr');
await setD('2027-01-08');const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pteam',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,off,'\n ',warn,'| sat:',off2,JSON.stringify(w2),'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
