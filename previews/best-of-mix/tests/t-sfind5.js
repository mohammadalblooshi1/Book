const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,lang,qs] of [[1280,'en',['waiting list','day off','allergy','travelling','hair type','touch-up']],[390,'ar',['قائمة الانتظار','إجازة','حساسية','مسافر','منو يناسبك','تعديل']]]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/builder.html');await p.evaluate(l=>{localStorage.clear();localStorage.setItem('phx_lang_v','2');localStorage.setItem('phx_lang',l)},lang);await p.reload();await p.waitForTimeout(800);
await p.fill('#bName','Bean Cafe');await p.fill('#bType','Cafe');await p.fill('#bServices','Coffee - 10 min');await p.fill('#bPhone','+971500000000');await p.click('#buildBtn');await p.waitForTimeout(1500);
const out={};for(const q of qs){await p.evaluate(q=>{const f=document.getElementById('sFind');f.value=q;f.dispatchEvent(new Event('input'))},q);await p.waitForTimeout(200);out[q]=await p.$$eval('[data-sadd]',x=>x.filter(e=>!e.hidden&&e.dataset.sadd!=='custom').sort((a,b)=>(+getComputedStyle(a).order)-(+getComputedStyle(b).order)).map(e=>e.dataset.sadd).slice(0,6))}
console.log(w,await p.evaluate(()=>document.documentElement.lang),JSON.stringify(out));await p.close()}
console.log('errors',errs);await b.close()})();
