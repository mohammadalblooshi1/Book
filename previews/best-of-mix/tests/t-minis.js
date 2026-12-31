const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const days=await p.$$eval('.pminid',x=>x.map(d=>d.querySelector('h3').textContent+' / '+d.querySelector('p').textContent+' / '+[...d.querySelectorAll('button')].map(b=>b.textContent).join(',')));
await p.click('[data-mk="2027-03-20|10:20"]');const r=await p.textContent('#pminir');const dt=await p.inputValue('#dt'),tm=await p.inputValue('#tm');const note=await p.inputValue('#nt');
await p.click('[data-mk="2027-03-20|10:20"]');const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-minis'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n',days.join('\n '),'\n pick:',r,dt,tm,'\n note:',JSON.stringify(note),'\n off:',JSON.stringify(n2),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
