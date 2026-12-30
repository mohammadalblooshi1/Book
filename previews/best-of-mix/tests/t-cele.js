const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const hid0=await p.$eval('.pcelex',e=>e.hidden).catch(()=>'NO');
await p.click('[data-cele="Birthday"]');await p.fill('#pcelen','Sara Ali 0501234567');await p.check('#pceles');
const title=await p.$eval('.xs-celebrate h2,.xs-celebrate h3',e=>e.textContent).catch(()=>'?');const lab=await p.$eval('.pcelel span',e=>e.textContent);
const note=await p.inputValue('#nt');const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
const small=await p.evaluate(()=>[...document.querySelectorAll('.xs-celebrate button,.xs-celebrate input')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<24||r.width<24)}).length);
await p.click('[data-cele="Birthday"]');const note2=await p.inputValue('#nt');const hid2=await p.$eval('.pcelex',e=>e.hidden);
await p.addScriptTag({content:AX});await p.click('[data-cele="Anniversary"]');const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-celebrate'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'hidden at start',hid0,'| title',title,'| label',lab,'\n note:',JSON.stringify(note),'\n after untap:',JSON.stringify(note2),'hidden',hid2,'sx',sx,'small',small,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
