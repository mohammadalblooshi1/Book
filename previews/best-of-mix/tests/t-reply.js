const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,l] of [[1280,'en'],[390,'ar'],[390,'en'],[1280,'ar']]){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(l=>{try{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')}catch(e){}},l);const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/followup.html');await p.waitForTimeout(900);
const n=await p.evaluate(()=>{const B=JSON.parse(localStorage.getItem('phx_fu_books')||'[]');const now=Date.now();const f=B.filter(b=>!b.cx&&b.start>now);f.slice(0,3).forEach(b=>{b.sent=b.sent||{};b.sent.day=now;b.status='ok'});localStorage.setItem('phx_fu_books',JSON.stringify(B));return [B.length,f.length]});
await p.reload();await p.waitForTimeout(900);
const day=await p.evaluate(()=>[...document.querySelectorAll('#queue textarea')].map(t=>t.value).find(v=>/one word|كلمة وحدة/.test(v))||'(no day reminder due in queue)');
const ins=await p.$$('.repin');const replies=['تمام','Can we move it to Thursday?','hmm'];
for(let i=0;i<Math.min(ins.length,3);i++){const box=(await p.$$('.repin'))[0];await box.fill(replies[i]);await (await p.$$('[data-rep]'))[0].click();await p.waitForTimeout(150)}
const pills=await p.$$eval('.meta.rep',xs=>xs.map(x=>x.innerText.replace(/\n/g,' ')));const noRep=await p.textContent('#noRep');const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,l,n,'inputs',ins.length,'\n day text:',day.slice(0,260).replace(/\n/g,' / '),'\n pills:',pills,'\n noRep:',noRep,'sx',sx,'axe',v.length?v:'none');await ctx.close()}
console.log('errors',errs);await b.close()})();
