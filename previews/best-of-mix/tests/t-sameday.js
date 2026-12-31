const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const out=[w,f];
for(const t of ['07:30','10:00','19:00']){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-01T'+t+':00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(700);
const at=await p.$eval('.psdy',e=>e.dataset.open+'-'+e.dataset.close);const dis=await p.$eval('#psdyb',e=>e.disabled);let r=await p.textContent('#psdyr'),note='',dt='';
if(!dis){await p.click('#psdyb');r=await p.textContent('#psdyr');note=await p.inputValue('#nt');dt=await p.inputValue('#dt')}
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const h=await p.$eval('#psdyb',e=>e.getBoundingClientRect().height);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.psdy',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
out.push('\n '+t+' '+at+' disabled '+dis+' | '+r+' | '+JSON.stringify(note)+' '+dt+' sx '+sx+' h '+Math.round(h)+' axe '+v);await c.close()}console.log(out.join(' '))}
console.log('errors',errs);await b.close()})();
