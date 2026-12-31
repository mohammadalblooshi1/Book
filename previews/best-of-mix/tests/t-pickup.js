const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-31T07:40:00'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const t=await p.$$eval('[data-pkt]',x=>x.map(e=>e.textContent+(e.disabled?'x':'')).join(' '));
await p.click('[data-pkt="480"]');const tm=await p.inputValue('#tm');await p.click('[data-pkw]:nth-of-type(2)');const vis=await p.isVisible('#ppkcar');await p.fill('#ppkcar','White Patrol 12345');const r=await p.textContent('#ppkr');const note=await p.inputValue('#nt');const car=await p.inputValue('#ppkcar');
await p.evaluate(()=>{const d=document.getElementById('dt');d.value='2027-01-02';d.dispatchEvent(new Event('change',{bubbles:true}))});const t2=await p.$$eval('[data-pkt]:disabled',x=>x.length);
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-pickup'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,t,'\n tm',tm,'car field',vis,JSON.stringify(car),'\n',r,'\n note:',JSON.stringify(note),'\n tomorrow disabled',t2,'sx',sx,'axe',v.length?v:'none');await c.close()}
console.log('errors',errs);await b.close()})();
