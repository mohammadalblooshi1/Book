const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[1280,'en'],[390,'ar']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2');
 localStorage.setItem('phxb_req:/_bk-test.html:Glow Salon',JSON.stringify({s:'Haircut',d:'2026-12-31',t:'10:00',n:'Sara',at:Date.now()-3*3600e3,k:0}));
 localStorage.setItem('phx_minutes',JSON.stringify([{id:'a',at:Date.now()-864e5,title:l==='ar'?'اجتماع الفريق':'Team meeting',m:{actions:[{task:l==='ar'?'ترسل عرض السعر للعميل':'Send the quote to the client',owner:l==='ar'?'مريم':'Mariam'}]}}]))},l);
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/assistant.html');await p.waitForTimeout(1500);
const t=await p.$eval('.brf',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO BRIEF');await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.brf',{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id)).catch(()=>['x']);
await p.locator('.brf').screenshot({path:S+'/wait-'+w+'.png'}).catch(()=>{});console.log(w,l,t,'\n axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
