const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
// 1) saving: press team + seen, show #ok
const teamV=await p.$eval('[data-team]',e=>e.getAttribute('data-team'));await p.locator('[data-team]').first().click();await p.locator('[data-seen]').first().click();
const saved=await p.evaluate(()=>{const ok=document.getElementById('ok');ok.classList.add('show');return new Promise(r=>setTimeout(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('phxb_usual:'));r(k?JSON.parse(localStorage.getItem(k)):null)},200))});
// patch saved with a real time/service so the bar can show
await p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('phxb_usual:'));const u=JSON.parse(localStorage.getItem(k));u.s=document.getElementById('sv').options[document.getElementById('sv').options.length-1].value;u.t='11:00';u.n='Sara Ali';localStorage.setItem(k,JSON.stringify(u))});
await p.reload();await p.waitForTimeout(900);
const bar=await p.$eval('[aria-label="Book your usual"],[aria-label="احجز المعتاد"]',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO BAR');
await p.click('#usGo').catch(e=>console.log('no usGo'));await p.waitForTimeout(300);
const pressed=await p.evaluate(()=>[...document.querySelectorAll('[data-team][aria-pressed=true],[data-seen][aria-pressed=true]')].map(b=>b.getAttribute('data-team')||b.getAttribute('data-seen')));const note=await p.inputValue('#nt');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,'saved x:',JSON.stringify(saved&&saved.x),'\n bar:',bar,'\n pressed after:',pressed,'\n note:',JSON.stringify(note),'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
