const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f,say] of [[1280,'_bk-test.html','I need to move my booking'],[390,'_bk-test-ar.html','ابا اغير موعدي'],[390,'_bk-test.html','can I reschedule?'],[1280,'_bk-test-ar.html','ابا اأجل الموعد']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript((f)=>{try{const d=new Date();d.setDate(d.getDate()+1);const i=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');localStorage.setItem('phxb_last:/'+f+':Glow Salon',JSON.stringify({s:'Haircut',d:i,t:'16:00',ref:'GS-12'}))}catch(e){}},f);
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.locator('.cbf').first().click();
await p.waitForTimeout(300);await p.fill('.cbi input',say);await p.press('.cbi input','Enter');await p.waitForTimeout(600);
let last=await p.$$eval('.cbb',bs=>bs[bs.length-1].textContent);let chips=await p.$$eval('.cbc button',bs=>bs.map(b=>b.getAttribute('data-a')+'='+b.textContent));
if(chips.some(c=>c.startsWith('mv='))){await p.click('.cbc [data-a="mv"]');await p.waitForTimeout(400);last=await p.$$eval('.cbb',bs=>bs[bs.length-1].textContent);chips=await p.$$eval('.cbc button',bs=>bs.map(b=>b.getAttribute('data-a')+'='+b.textContent));}
const m3=await p.evaluate(()=>window.PHX_move3);
const j=chips.find(c=>c.startsWith('j:'));if(j){await p.click('.cbc [data-a="'+j.split('=')[0]+'"]');await p.waitForTimeout(400);}
const after=await p.$$eval('.cbb',bs=>bs.slice(-2).map(x=>x.textContent).join(' | '));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.cbw,.cb')||document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n ask:',last.slice(0,140),'\n chips:',chips.slice(0,5),'\n m3',m3,'\n after:',after.slice(0,220),'\n axe',v.length?v.slice(0,3):'none');await p.close()}
console.log('errors',errs);await b.close()})();
