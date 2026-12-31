const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-31T10:00:00'));p.on('pageerror',e=>errs.push(e.message));const t0=Date.now();
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(1200);
const secs=await p.$$eval('[class*="xs-"]',x=>x.length);
await p.evaluate(()=>{const t=document.getElementById('tm');if(t.tagName==='SELECT'){t.selectedIndex=Math.min(4,t.options.length-1)}else t.value='18:00';t.dispatchEvent(new Event('change',{bubbles:true}))});
const k=await p.$$eval('[data-cbk]:not(:disabled)',x=>x.map(e=>e.getAttribute('data-cbk')));await p.click(`[data-cbk="${k[2]}"]`);
await p.click('[data-pkt]:not(:disabled)');await p.click('[data-rgw]');await p.click('[data-rtp]');
const rows=await p.$$('#pfinl li');await (await rows[0].$('select')).selectOption({index:1});await (await rows[1].$('select')).selectOption({index:2});
await p.fill('#pduem','2026-05');await p.click('#pgsta');await p.fill('#pgstl input','Ali');
await p.click('[data-mk]');
const note=await p.inputValue('#nt');const bytes=(await p.content()).length;
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'sections',secs,'html',bytes,'\n note:\n'+note,'\n sx',sx,'axe',v.length?v:'none');await c.close()}
console.log('errors',errs);await b.close()})();
