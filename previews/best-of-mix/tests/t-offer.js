const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
const cases=[['en',1280,'Hi, we are planning an engagement party on 14 Feb for about 60 guests, budget around 25k AED. Do you have availability?'],['ar',390,'السلام عليكم، نبا نسوي حفلة تخرج حق ١٢٠ شخص يوم ٢٠ مارس، الميزانية حدود ٤٠ ألف درهم'],['en',390,'Do you do weddings? Something small, maybe 12 people.'],['en',1280,'Need a quote for a company dinner, 150 guests, budget AED 20,000, on 2027-03-05']];
for(const [l,w,msg] of cases){const ctx=await b.newContext({viewport:{width:w,height:900}});await ctx.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.setItem('phx_lang_v','2');window.__wa=[];window.open=u=>{window.__wa.push(u);return {}}},l);
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/offer.html');await p.waitForTimeout(400);
await p.click('#go');const e1=await p.textContent('#er');
await p.fill('#bz','Rose Garden Hall');await p.fill('#pk','Garden evening – AED 18,000 – up to 80\nGrand hall – AED 35,000 – up to 200\nMajlis room – up to 30');await p.fill('#mn','20');
await p.fill('#eq',msg);await p.click('#go');await p.waitForTimeout(200);
const f=await p.evaluate(()=>window.PHX_offer);await p.click('#wa');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.screenshot({path:S+'/offer-'+l+w+'.png',fullPage:true});
console.log(l,w,'empty:',e1,'\n found:',JSON.stringify({g:f.g,dt:f.dt,b:f.b,fits:f.fits}),'\n---\n'+f.out+'\n---','wa',(await p.evaluate(()=>window.__wa.length)),'axe',v.length?v:'none','sx',sx);await ctx.close()}
console.log('errors',errs);await b.close()})();
