const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const sec=await p.$eval('.xs-askus',e=>e.innerText.replace(/\n+/g,' | ')).catch(()=>'NO SECTION');
await p.locator('[data-aska="Yes"]').click();await p.locator('[data-aska="No"]').nth(1).click();await p.fill('[data-askt]','Shoulder length 784-1990-1234567-1');
const note=await p.inputValue('#nt');const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
const small=await p.evaluate(()=>[...document.querySelectorAll('.xs-askus button,.xs-askus input')].filter(e=>{const r=e.getBoundingClientRect();return r.height<24||r.width<24}).length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-askus'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n sec:',sec.slice(0,200),'\n note:',JSON.stringify(note),'sx',sx,'small',small,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
