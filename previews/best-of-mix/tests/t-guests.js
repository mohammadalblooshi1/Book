const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.click('#pgsta');await p.fill('#pgstl li:nth-child(1) input','Omar 0501112233');await p.click('#pgsta');await p.fill('#pgstl li:nth-child(2) input','Sara');
const r1=await p.textContent('#pgstr');const note=await p.inputValue('#nt');
await p.click('#pgsta');const dis=await p.isDisabled('#pgsta');const r2=await p.textContent('#pgstr');
await p.click('#pgstl li:nth-child(3) button');const r3=await p.textContent('#pgstr');
const btn=await p.textContent('#pgsta');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-guests'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,btn,'\n two:',r1,'\n note:',JSON.stringify(note),'\n three:',r2,'disabled',dis,'\n removed:',r3,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
