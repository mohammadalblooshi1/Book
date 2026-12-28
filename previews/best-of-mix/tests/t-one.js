const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l,x] of [[390,'ar','صالون نور في دبي، قص شعر 80 درهم، أظافر 60 درهم، من 10 الصبح لين 10 الليل'],[1280,'en','Ace Padel Club in Abu Dhabi, court 1 hour 150 AED, coaching 200 AED, open 7 am to 11 pm']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/home.html');await p.waitForTimeout(900);
if(await p.evaluate(()=>document.documentElement.lang)!==l){await p.click('#lang2');await p.waitForTimeout(500)}
await p.fill('#oneQ',x);await p.press('#oneQ','Enter');await p.waitForTimeout(2500);
const r=await p.evaluate(()=>({txt:document.getElementById('onePg').innerText.replace(/\n/g,' | '),href:document.querySelector('#onePg .go3').getAttribute('href'),ph:document.getElementById('oneQ').placeholder.slice(0,30)}));
await p.locator('[data-door="biz"]').screenshot({path:S+'/one-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('[data-door="biz"]',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,l,JSON.stringify(r),'axe',v.length?v:'none','sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
await p.click('#onePg .go3');await p.waitForTimeout(2500);console.log('  builder:',JSON.stringify(await p.evaluate(()=>['bName','bType','bCity','bServices','bHours'].map(i=>(document.getElementById(i)||{}).value))));await p.close()}
console.log('errors',errs);await b.close()})();
