const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await ctx.addInitScript(()=>{window.open=u=>{window.__u=u;return {}}});await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.click('.stp[data-st="1"] [data-next]');await p.waitForTimeout(300);await p.locator('.pkd [data-d]:not([disabled]):not([aria-disabled=true])').nth(1).click({force:true});await p.waitForTimeout(300);await p.locator('.pkt [data-t]').first().click();await p.waitForTimeout(300);
const nx=p.locator('.stp[data-st="2"] [data-next]');if(await nx.count())await nx.click();await p.fill('#nm','Test');await p.fill('#ph','0500000000');
await p.evaluate(()=>document.getElementById('f').requestSubmit());await p.waitForTimeout(500);const t1=(await p.$eval('#ok .rqt',e=>e.innerText)).replace(/\n/g,' | ');
await p.click('#ok [data-rq="1"]');await p.waitForTimeout(100);const t2=await p.$eval('#ok .rqt small',e=>e.textContent);
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('#ok .rqt',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));await p.locator('#ok .rqt').screenshot({path:S+'/rq-'+w+'.png'});
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://localhost:3330/'+f);await q.waitForTimeout(800);const t3=(await q.$eval('.rqb',e=>e.innerText)).replace(/\n/g,' | ');
await q.click('.rqb [data-rq="n"]');const nud=decodeURIComponent((await q.evaluate(()=>window.__u)).split('text=')[1]);await q.click('.rqb [data-rq="2"]');const t4=await q.$eval('.rqb small',e=>e.textContent);
await q.addScriptTag({content:AX});const v2=await q.evaluate(async()=>(await axe.run('.rqb',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));await q.click('.rqb [data-rq="x"]');const gone=await q.$('.rqb');
console.log(w,'\n after send:',t1,'\n replied:',t2,'\n return:',t3,'\n nudge:',nud,'\n confirmed:',t4,'\n hidden',!gone,'axe',v.length?v:'none',v2.length?v2:'none','sx',await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await ctx.close()}
console.log('errors',errs);await b.close()})();
