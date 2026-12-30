const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const sec=await p.$eval('.xs-stay',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO SECTION');const set=async v=>{await p.evaluate(v=>{const d=document.getElementById('dt');d.value=v;d.dispatchEvent(new Event('change',{bubbles:true}))},v);await p.waitForTimeout(120)};
await set('2027-01-04');const mon=await p.evaluate(()=>window.PHX_stay);await p.click('[data-stn="1"]');await p.waitForTimeout(80);const mon2=await p.evaluate(()=>window.PHX_stay);
await set('2027-01-07');const thu=await p.evaluate(()=>window.PHX_stay);const dis=await p.$eval('[data-stn="-1"]',e=>e.disabled);
await p.click('[data-stlate]');await p.waitForTimeout(80);const note=await p.inputValue('#nt');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.xs-stay',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.locator('.xs-stay').screenshot({path:S+'/stay-'+w+'.png'});
console.log(w,'\n',sec,'\n mon:',mon.nights,mon.need,'| +1:',mon2.msg,'\n thu:',thu.nights,thu.need,thu.msg,'minus disabled',dis,'\n note',JSON.stringify(note),'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
