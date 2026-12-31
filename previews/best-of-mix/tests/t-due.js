const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-31T12:00:00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const at=await p.$eval('.pdue',e=>e.dataset.km+'/'+e.dataset.mo);
await p.fill('#pduem','2026-08');const r1=await p.textContent('#pduer');
await p.fill('#pduek0','25000');await p.fill('#pduek1','34200');const r2=await p.textContent('#pduer');const note=await p.inputValue('#nt');
await p.fill('#pduem','2026-05');await p.fill('#pduek1','36500');const r3=await p.textContent('#pduer');const n3=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-due'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,at,'\n 1:',r1,'\n 2:',r2,'\n note:',JSON.stringify(note),'\n 3:',r3,'\n n3:',JSON.stringify(n3),'sx',sx,'axe',v.length?v:'none');await c.close()}
console.log('errors',errs);await b.close()})();
