const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
// UAE times: Thu 31 Dec 2026 11:00 (open line1), Thu 15:00 (closed -> line1 next Sun, line2 Sat), Sat 2 Jan 17:00 (line2 open)
for(const [w,f,iso] of [[1280,'_bk-test.html','2026-12-31T06:00:00Z'],[390,'_bk-test.html','2026-12-31T17:00:00Z'],[390,'_bk-test-ar.html','2026-12-31T07:00:00Z'],[390,'_bk-test.html','2026-12-31T11:00:00Z'],[1280,'_bk-test-ar.html','2027-01-02T13:00:00Z']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date(iso));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const L=await p.$$eval('.pwalk li',x=>x.map(li=>{const s=li.querySelector('.pwlive');return s?(s.classList.contains('on')?'[ON] ':'')+s.textContent:'-'}));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.pwalk'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,iso,L,'axe',v.length?v:'none');await c.close()}
console.log('errors',errs);await b.close()})();
