const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const leg=await p.$$eval('.pturn legend',l=>l.map(x=>x.textContent));const mins=await p.evaluate(()=>window.PHX_mins&&PHX_mins(document.getElementById('sv').value));
await p.fill('#ptod','2027-01-08');await p.fill('#ptot','11:00');const dt=await p.inputValue('#dt'),tm=await p.inputValue('#tm');const r1=await p.textContent('#pturnr');
await p.fill('#ptid','2027-01-08');await p.fill('#ptit','15:00');const r2=await p.textContent('#pturnr');const note=await p.inputValue('#nt');
await p.fill('#ptit','11:20');const r3=await p.textContent('#pturnr');await p.fill('#ptit','10:00');const r4=await p.textContent('#pturnr');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-turnover'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,leg,'mins',mins,'dt/tm',dt,tm,'\n r1:',r1,'\n r2:',r2,'\n r3:',r3,'\n r4:',r4,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
