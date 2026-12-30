const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.evaluate(()=>{const t=document.getElementById('tm');t.value='16:00';t.dispatchEvent(new Event('change',{bubbles:true}))});
await p.locator('#ppl .pps').first().selectOption('Fish');await p.click('[data-jstep="0"]');await p.click('[data-tgp="0"]');
const note=await p.inputValue('#nt');
const info=await p.evaluate(()=>{const o={};for(const c of ['picks','journey','together']){const e=document.querySelector('.xs-'+c);if(!e){o[c]='MISSING';continue}const fs=[...e.querySelectorAll('*')].filter(x=>x.childNodes.length&&[...x.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())).map(x=>parseFloat(getComputedStyle(x).fontSize));const t=[...e.querySelectorAll('button,select,input')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height<36}).map(x=>x.className+':'+Math.round(x.getBoundingClientRect().height));o[c]={minFont:Math.min(...fs),small:t}}return o});
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,JSON.stringify(info),'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
