const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>errs.push(e.message));
// mock claude only on the TOP page (like the artifact), not in frames
await p.addInitScript(()=>{if(window!==window.top)return;const f=async()=>({text:''});f.json=async(m)=>{await new Promise(r=>setTimeout(r,200));return {type:'answer',reply:'Bridge works: '+m[m.length-1].content.slice(-30),suggestions:[]}};window.claude={use:async n=>n==='sample'?f:null}});
await p.goto('http://localhost:3330/_bk-test-top.html');await p.waitForTimeout(1500);
const fr=p.frames().find(f=>/home.html/.test(f.url()));await fr.goto('http://localhost:3330/assistant.html');await p.waitForTimeout(1500);
const af=p.frames().find(f=>/assistant.html/.test(f.url()));
await af.evaluate(()=>window.PHX_ask('who r u'));await p.waitForTimeout(2000);console.log('reply:',(await af.evaluate(()=>document.querySelector('#chat').innerText.slice(-160))).replace(/\n/g,' | '));
const q=await b.newPage();await q.goto('http://localhost:3330/assistant.html');await q.waitForTimeout(1000);await q.evaluate(()=>window.PHX_ask('who r u'));await q.waitForTimeout(1500);await q.evaluate(()=>window.PHX_ask('yesterday did I book'));await q.waitForTimeout(1500);console.log('no AI:',(await q.evaluate(()=>document.querySelector('#chat').innerText.slice(-420))).replace(/\n/g,' | '));
console.log('errors',errs);await b.close()})();
