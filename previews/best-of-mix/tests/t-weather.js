const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const rule=await p.textContent('.pwxr');const q=await p.textContent('.xs-weather .plvh');const btn=await p.$$eval('[data-wx]',x=>x.map(b=>b.textContent));
await p.click('[data-wx]:nth-child(1)');await p.click('[data-wx]:nth-child(3)');const note=await p.inputValue('#nt');const pr=await p.$$eval('[data-wx]',x=>x.map(b=>b.getAttribute('aria-pressed')));
await p.click('[data-wx]:nth-child(3)');const note2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-weather'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n',rule,'|',q,btn,'\n note:',JSON.stringify(note),pr,'\n off:',JSON.stringify(note2),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
