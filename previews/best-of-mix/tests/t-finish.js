const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html'],[390,'_bk-test.html'],[1280,'_bk-test-ar.html']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const opts=await p.$$eval('#pfinl li:first-child option',x=>x.map(e=>e.textContent).join('|'));
const rows=await p.$$('#pfinl li');await (await rows[0].$('input')).fill('Sara 0501234567');await (await rows[0].$('select')).selectOption({index:1});await (await rows[1].$('input')).fill('Mona');await (await rows[1].$('select')).selectOption({index:3});
const r0=await p.textContent('#pfinr');
await p.evaluate(()=>{const t=document.getElementById('tm');if(t.tagName==='SELECT'){t.selectedIndex=Math.min(4,t.options.length-1)}else t.value='18:00';t.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(200);
await p.click('#pfina');const r3=await p.$$('#pfinl li');await (await r3[2].$('select')).selectOption({index:2});
const li=await p.$$eval('#pfint li',x=>x.map(e=>e.textContent));const r1=await p.textContent('#pfinr');const note=await p.inputValue('#nt');const nm=await (await rows[0].$('input')).inputValue();
await p.click('#pfinl li:nth-child(3) [data-fx]');const n2=await p.inputValue('#nt');
const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const small=await p.evaluate(()=>[...document.querySelectorAll('.pfin button,.pfin input,.pfin select')].filter(e=>e.getBoundingClientRect().height<44).length);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.xs-finish'),{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,opts,'\n no time:',r0,'\n',li.join(' / '),'\n',r1,'name',JSON.stringify(nm),'\n note:',JSON.stringify(note),'\n after remove:',JSON.stringify(n2),'sx',sx,'small',small,'axe',v.length?v:'none');await p.close()}
console.log('errors',errs);await b.close()})();
