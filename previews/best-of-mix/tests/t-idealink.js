const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.fill('[data-itext]','small rose');await p.click('[data-ipick="wrist"]');
await p.fill('[data-ilink]','pinterest.com/pin/1');const w1=await p.isVisible('[data-ilinkw]');const n1=await p.inputValue('#nt');
await p.fill('[data-ilink]','https://www.pinterest.com/pin/12345/?utm_source=x&phone=0501234567#top');const w2=await p.isVisible('[data-ilinkw]');const note=await p.inputValue('#nt');
const lab=await p.$$eval('.pidt span',x=>x.map(e=>e.textContent));
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.pidea'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,lab,'\n bad-link warn:',w1,JSON.stringify(n1),'\n good warn:',w2,'\n note:',JSON.stringify(note),'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
