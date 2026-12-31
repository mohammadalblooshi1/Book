const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-31T08:00:00Z'));p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.click('#pgsta');await p.fill('#pgstl input','Ali');const k=await p.$$eval('[data-cbk]:not(:disabled)',x=>x.map(e=>e.getAttribute('data-cbk')));await p.click(`[data-cbk="${k[3]}"]`);await p.click('[data-cbw]');
const note=await p.inputValue('#nt');const live=await p.textContent('.pwlive');
const info=await p.evaluate(()=>{const o={};for(const c of ['guests','callback','walkin']){const e=document.querySelector('.xs-'+c);if(!e){o[c]='MISSING';continue}const fs=[...e.querySelectorAll('*')].filter(x=>[...x.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())).map(x=>parseFloat(getComputedStyle(x).fontSize));const t=[...e.querySelectorAll('button,select,input')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height<44}).map(x=>(x.id||x.className||x.tagName)+':'+Math.round(x.getBoundingClientRect().height));const h=e.querySelector('h2');o[c]={minFont:Math.min(...fs),small:t,title:h&&h.textContent}}return o});
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,JSON.stringify(info),'\n live:',live,'\n note:',JSON.stringify(note),'sx',sx,'axe',v.length?v:'none');await c.close()}
console.log('errors',errs);await b.close()})();
