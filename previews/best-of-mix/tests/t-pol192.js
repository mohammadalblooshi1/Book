const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const set=async(id,v)=>p.evaluate(([id,v])=>{const a=document.getElementById(id);a.value=v;a.dispatchEvent(new Event('change',{bubbles:true}))},[id,v]);
await set('dt','2027-02-06');await set('tm','10:00');await set('ptribd','2027-02-20');await p.click('[data-wx]');
const note=await p.inputValue('#nt');const chg=await p.textContent('#pchgr');
const info=await p.evaluate(()=>{const o={};for(const c of ['changeby','weather','trial']){const e=document.querySelector('.xs-'+c);if(!e){o[c]='MISSING';continue}const fs=[...e.querySelectorAll('*')].filter(x=>[...x.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())).map(x=>parseFloat(getComputedStyle(x).fontSize));const t=[...e.querySelectorAll('button,select,input')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height<36}).map(x=>(x.id||x.className)+':'+Math.round(x.getBoundingClientRect().height));const ttl=e.querySelector('h2,h3');o[c]={minFont:Math.min(...fs),small:t,title:ttl&&ttl.textContent}}return o});
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,JSON.stringify(info),'\n chg:',chg,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
