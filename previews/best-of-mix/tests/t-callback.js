const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const rows=await p.$$eval('.pcbd b',x=>x.map(e=>e.textContent));
const k=await p.$$eval('[data-cbk]',x=>x.map(e=>e.getAttribute('data-cbk')));
await p.click(`[data-cbk="${k[4]}"]`);await p.click(`[data-cbk="${k[7]}"]`);await p.click(`[data-cbk="${k[9]}"]`);
const dis=await p.$$eval('[data-cbk]:disabled',x=>x.length);const r1=await p.textContent('#pcbr');
await p.click('[data-cbw]');const note=await p.inputValue('#nt');
await p.click(`[data-cbk="${k[7]}"]`);const r2=await p.textContent('#pcbr');const dis2=await p.$$eval('[data-cbk]:disabled',x=>x.length);
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const small=await p.evaluate(()=>[...document.querySelectorAll('.pcbd button')].filter(e=>e.getBoundingClientRect().height<44).length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-callback'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,rows.join(' | '),'\n three:',r1,'disabled',dis,'\n note:',JSON.stringify(note),'\n two:',r2,'disabled',dis2,'sx',sx,'small',small,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
