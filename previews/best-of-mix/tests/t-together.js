const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const pairs=await p.$$eval('[data-tgp]',x=>x.map(b=>b.textContent));
await p.evaluate(()=>{const t=document.getElementById('tm');t.value='16:00';t.dispatchEvent(new Event('change',{bubbles:true}))});
await p.click('[data-tgp="0"]');const r1=await p.textContent('#ptogr');const sv=await p.inputValue('#sv');const note=await p.inputValue('#nt');
await p.click('[data-tgx]');const r2=await p.textContent('#ptogr');
await p.selectOption('#ptogs',{index:1});const r3=await p.textContent('#ptogr');const lab=await p.textContent('.ptogl');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-together'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,pairs,lab,'\n pair:',r1,'sv=',sv,'\n note:',JSON.stringify(note),'\n removed:',JSON.stringify(r2),'\n added:',r3,'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
