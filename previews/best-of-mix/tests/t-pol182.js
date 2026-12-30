const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(900);
const SEL='.xs-celebrate,.xs-arrive,.xs-turnover,.xs-opengames';
const r=await p.evaluate(sel=>{const out={};document.querySelectorAll(sel).forEach(s=>{const id=s.className.match(/xs-\w+/)[0];const over=[...s.querySelectorAll('*')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX!=='auto'&&e.clientWidth>0).map(e=>e.className||e.tagName).slice(0,3);
const small=[...s.querySelectorAll('button,input,a')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&(q.height<24||q.width<24)}).length;
const fs=[...s.querySelectorAll('p,button,dd,dt,b,span,small,label')].map(e=>parseFloat(getComputedStyle(e).fontSize)).filter(Boolean);
const latin=document.documentElement.lang==='ar'?[...s.querySelectorAll('h2,h3,.plvh,button')].filter(e=>/^[A-Za-z ,.?']{12,}$/.test(e.textContent.trim())&&!e.closest('[data-aska],[data-bands]')).map(e=>e.textContent.trim()).slice(0,3):[];
out[id]={over,small,minFont:Math.min(...fs),h:Math.round(s.getBoundingClientRect().height),latin}});return out},SEL);
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async sel=>{const o=[];for(const s of document.querySelectorAll(sel))o.push(...(await axe.run(s,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));return o},SEL);
console.log(w,f,'sx',sx,JSON.stringify(r),'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
