const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const set=async(id,v)=>p.evaluate(([id,v])=>{const a=document.getElementById(id);a.value=v;a.dispatchEvent(new Event('change',{bubbles:true}))},[id,v]);
await set('dt','');await set('ptribd','2027-02-20');const r0=await p.textContent('#ptrir');
await set('dt','2027-02-06');const r1=await p.textContent('#ptrir');const note=await p.inputValue('#nt');
await set('dt','2027-02-18');const r2=await p.textContent('#ptrir');const w2=await p.getAttribute('#ptrir','class');
await set('dt','2027-02-25');const r3=await p.textContent('#ptrir');const note3=await p.inputValue('#nt');
const lab=await p.textContent('.ptril');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-trial'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,lab,'\n none:',r0,'\n ok:',r1,'\n note:',JSON.stringify(note),'\n close:',r2,w2,'\n after:',r3,'\n note3:',JSON.stringify(note3),'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
