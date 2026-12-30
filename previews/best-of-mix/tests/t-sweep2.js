const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');
const pages=['home.html','assistant.html','builder.html','poll.html','approve.html','pass.html','room.html?demo=1','social.html','forms.html','form.html','followup.html','inbox.html','game.html','privacy.html','workforce.html','index.html','offer.html','handover.html','onway.html','best.html'];
(async()=>{const b=await chromium.launch();
for(const [w,l] of [[390,'ar'],[390,'en'],[1280,'en'],[1280,'ar']]){const ctx=await b.newContext({viewport:{width:w,height:860}});await ctx.addInitScript(l=>{try{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2')}catch(e){}},l);
 for(const pg of pages){const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,80)));try{await p.goto('http://localhost:3330/'+pg,{waitUntil:'load',timeout:20000})}catch(e){console.log(w,l,pg,'LOAD FAIL');await p.close();continue}await p.waitForTimeout(1200);
  await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.map(x=>x.id+'×'+x.nodes.length+' '+x.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; ')));
  const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  const small=await p.evaluate(()=>[...document.querySelectorAll('button,a[href],[role=button],input[type=checkbox],input[type=radio],select')].filter(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&(r.height<24||r.width<24)&&!e.closest('p,li')}).slice(0,4).map(e=>(e.id||e.className||e.tagName).toString().slice(0,30)+'('+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+')'));
  if(v.length||sx>0||errs.length||small.length)console.log(w,l,pg,'| axe:',v.join(' || ')||'-','| sx',sx,'| err',errs.join(';')||'-','| small',small.join(',')||'-');await p.close()}
 await ctx.close()}
console.log('done');await b.close()})();
