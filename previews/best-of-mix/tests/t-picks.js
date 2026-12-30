const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.open=(u)=>{window.__op=u;return null}});
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const li=p.locator('#ppl li');await li.nth(0).locator('.ppn').fill('Sara 0501234567');await li.nth(0).locator('.pps').nth(0).selectOption('Grilled fish');await li.nth(0).locator('.pps').nth(1).selectOption('Luqaimat');
await p.click('#ppadd');await li.nth(1).locator('.ppn').fill('Ali');await li.nth(1).locator('.pps').nth(0).selectOption('Grilled fish');
await p.click('#ppadd');await li.nth(2).locator('.pps').nth(0).selectOption('Chicken machboos');
const tot=await p.textContent('#pptot');const note=await p.inputValue('#nt');
await li.nth(2).locator('.ppx').click();const tot2=await p.textContent('#pptot');
await p.click('#ppshare');const share=await p.evaluate(()=>decodeURIComponent((window.__op||'').split('text=')[1]||''));
const btn=await p.$$eval('.ppr button',b=>b.map(x=>x.textContent));const ph=await p.getAttribute('.ppn','placeholder');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const small=await p.evaluate(()=>[...document.querySelectorAll('.xs-picks button,.xs-picks input,.xs-picks select')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<24||r.width<24)}).length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-picks'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,btn,ph,'\n tot:',tot,'\n after remove:',tot2,'\n note:',JSON.stringify(note),'\n share:',JSON.stringify(share),'sx',sx,'small',small,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
