const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const opts=await p.$$eval('#sv option',o=>o.map(x=>x.value));const lead=await p.textContent('.xs-journey .plvh').catch(()=>'NO');
await p.click('[data-jstep="0"]');const r1=await p.textContent('#pjres');const sv1=await p.inputValue('#sv');const cls=await p.$$eval('.pjb',bs=>bs.map(b=>b.className.replace('pjb','').trim()||'-'));
await p.click('[data-jstep="2"]');const r2=await p.textContent('#pjres');
await p.click('[data-jstep="-1"]');const r3=await p.textContent('#pjres');const note=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-journey'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,opts,lead,'\n step0:',r1,'sv=',sv1,cls,'\n step2:',r2,'\n start:',r3,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
