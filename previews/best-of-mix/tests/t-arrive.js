const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const win=await p.$eval('.parrw',e=>e.dataset.win).catch(()=>'NO');const m0=await p.textContent('#parrm');
const sl=p.locator('#times button:visible, .times button:visible, [data-t]:visible').first();let via='slot';if(await sl.count()){await sl.click()}else{via='input';await p.evaluate(()=>{const t=document.getElementById('tm');t.value='10:00';t.dispatchEvent(new Event('change',{bubbles:true}))})}
await p.waitForTimeout(150);const tm=await p.inputValue('#tm');const m1=await p.textContent('#parrm');const note=await p.inputValue('#nt');
await p.evaluate(()=>{const t=document.getElementById('tm');t.value='23:00';t.dispatchEvent(new Event('change',{bubbles:true}))});const m2=await p.textContent('#parrm');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-arrive'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'win',win,'via',via,tm,'\n m0:',m0,'\n m1:',m1,'\n m2(23:00):',m2,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
