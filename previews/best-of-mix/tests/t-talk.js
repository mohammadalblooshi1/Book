const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,en,q] of [[390,'ar','ابا قص شعر باچر الساعة 5 لـ2'],[1280,'en','Table for 4 tomorrow at 8 pm']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/home.html');await p.waitForTimeout(1000);
const cur=await p.evaluate(()=>document.documentElement.lang);if(cur!==en){const t=await p.$('#lang2');if(t){await t.click();await p.waitForTimeout(500)}}
await p.click('#micBig');await p.waitForTimeout(300);await p.fill('#typeQ',q);await p.press('#typeQ','Enter');await p.waitForTimeout(400);
const r=await p.evaluate(()=>({lang:document.documentElement.lang,mic:document.getElementById('micT').textContent,chips:[...document.querySelectorAll('#undC i')].map(i=>i.textContent),go:document.getElementById('askGo').getAttribute('href'),ai:document.getElementById('askAi').textContent}));
await p.locator('.ask').screenshot({path:S+'/talk-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.ask',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.click('#askGo');await p.waitForTimeout(1500);const last=await p.evaluate(()=>(document.querySelector('#chat')||document.body).innerText.slice(-200).replace(/\n/g,' | '));
console.log(w,JSON.stringify(r),'axe',v.length?v:'none','| assistant:',last);await p.close()}
console.log('errors',errs);await b.close()})();
