const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.click('.stp[data-st="1"] [data-next]');await p.waitForTimeout(300);await p.click('.pkgrid summary');await p.waitForTimeout(200);
const g=await p.evaluate(()=>({rows:[...document.querySelectorAll('.pkgrid tbody tr')].map(r=>r.innerText.replace(/\s+/g,' ')),sum:document.querySelector('.pkgrid summary').textContent}));
await p.locator('.pkgrid').screenshot({path:S+'/grid-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pkgrid',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
const cell=p.locator('.pkg[data-gp="2"]').nth(1);const lab=await cell.getAttribute('aria-label');await cell.click();await p.waitForTimeout(300);const r=await p.evaluate(()=>({on:(document.querySelector('.pkd button.on')||{}).dataset?.d,foc:document.activeElement.dataset.t,open:document.querySelector('.pkgrid').open}));
console.log(w,f,JSON.stringify(g),'\n click',lab,'->',JSON.stringify(r),'axe',v.length?v:'none','sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close()}
console.log('errors',errs);await b.close()})();
