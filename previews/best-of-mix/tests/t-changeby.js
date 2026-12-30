const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const set=async(d,t)=>p.evaluate(([d,t])=>{const a=document.getElementById('dt'),b=document.getElementById('tm');a.value=d;a.dispatchEvent(new Event('change',{bubbles:true}));b.value=t;b.dispatchEvent(new Event('change',{bubbles:true}))},[d,t]);
await set('2027-01-05','16:00');const r1=await p.textContent('#pchgr');const note=await p.inputValue('#nt');
const now=new Date();const d0=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');await set(d0,'23:59');const r2=await p.textContent('#pchgr');
await set('2027-01-05','16:00');
await p.evaluate(()=>{const o=document.getElementById('ok');o.hidden=false;o.style.display='block'});await p.waitForTimeout(200);const okc=await p.textContent('#okChg').catch(()=>'NONE');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-changeby'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n r1:',r1,'\n note:',JSON.stringify(note),'\n soon:',r2,'\n ok:',okc,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
