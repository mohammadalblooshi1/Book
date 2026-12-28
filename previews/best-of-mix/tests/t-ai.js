const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
for(const mock of [true,false]){const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
if(mock)await p.addInitScript(()=>{const f=async()=>({text:''});f.json=async(m)=>{window.__msgs=m;await new Promise(r=>setTimeout(r,300));return {type:'answer',reply:'Mock booking expert answer: book 2 days ahead.',suggestions:['Remind me','Book it']}};window.claude={use:async n=>n==='sample'?f:null}});
await p.goto('http://localhost:3330/assistant.html');await p.waitForTimeout(1200);await p.evaluate(()=>window.PHX_ask('How early should I book a wedding venue?'));await p.waitForTimeout(2500);
const last=await p.evaluate(()=>{const m=[...document.querySelectorAll('#chat .msg, #chat [class*=ai]')].map(e=>e.innerText).filter(Boolean);return m.slice(-1)[0]||document.querySelector('#chat').innerText.slice(-300)});
const sent=await p.evaluate(()=>window.__msgs?window.__msgs[0].content.slice(0,80)+' … '+window.__msgs[0].content.slice(-60):'none');const demo=await p.$eval('#demoTag',e=>!e.hidden).catch(()=>'?');
console.log(mock?'MOCK':'NO AI','| demo tag',demo,'| reply:',last.replace(/\n/g,' ').slice(0,160),'| sent:',sent.replace(/\n/g,' '));await p.close()}
console.log('errors',errs);await b.close()})();
