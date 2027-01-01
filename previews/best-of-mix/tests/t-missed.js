const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f,clk] of [[390,'_bk-test.html','12:00'],[1280,'_bk-test-ar.html','12:00'],[1280,'_bk-test.html','10:05'],[390,'_bk-test-ar.html','10:30']]){const c=await b.newContext({viewport:{width:w,height:900},timezoneId:'Asia/Dubai'});const p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-06T'+clk+':00+04:00'));p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(f=>{localStorage.setItem('phxb_last:/'+f+':Glow Salon',JSON.stringify({d:'2027-01-06',t:'10:00',s:'Haircut',ref:'GS-7'}))},f);
let url='';await c.exposeFunction('x',()=>0);await p.addInitScript(()=>{window.open=(u)=>{window.__u=u;return null}});
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const card=await p.$('.ihr');if(!card){console.log(w,f,'NO CARD');await c.close();continue}
const btns=await p.$$eval('.ihr .r:not(.wy):not(.lt) button',x=>x.map(e=>e.textContent));
let msg='';if(await p.$('[data-miss]')){await p.click('[data-miss]');msg=decodeURIComponent((await p.evaluate(()=>window.__u||'')).split('text=')[1]||'');}
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.ihr',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id));
console.log(w,f,clk,btns,'\n ',msg,'sx',sx,'axe',v);await c.close()}
console.log('errors',errs);await b.close()})();
