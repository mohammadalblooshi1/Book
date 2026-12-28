const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f] of [[1280,'_bk-test.html'],[390,'_bk-test-ar.html']]){const ctx=await b.newContext({viewport:{width:w,height:900},acceptDownloads:true});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.open=u=>{window.__u=u;return {}}});await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.click('.stp[data-st="1"] [data-next]');await p.waitForTimeout(300);await p.locator('.pkd [data-d]:not([disabled]):not([aria-disabled=true])').nth(1).click();await p.waitForTimeout(300);await p.locator('.pkt [data-t]').first().click();await p.waitForTimeout(300);
const nx=p.locator('.stp[data-st="2"] [data-next]');if(await nx.count())await nx.click();await p.waitForTimeout(300);
await p.fill('#nm','Test');await p.fill('#ph','0500000000');const vis=await p.isVisible('#pvt');await p.locator('.pvt').screenshot({path:S+'/pvt-'+w+'.png'});await p.check('#pvt');
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('.pvt',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
await p.evaluate(()=>document.getElementById('f').requestSubmit());await p.waitForTimeout(400);const u=await p.evaluate(()=>window.__u||'');const msg=decodeURIComponent((u.split('text=')[1]||''));
const [dl]=await Promise.all([p.waitForEvent('download',{timeout:5000}).catch(()=>null),p.click('#ics').catch(()=>{})]);let ics='';if(dl){ics=fs.readFileSync(await dl.path(),'utf8')}
console.log(w,f,'visible',vis,'axe',v.length?v:'none','\n msg:',msg.replace(/\n/g,' / ').slice(-220),'\n ics:',(ics.match(/SUMMARY:[^\r\n]*/)||['none'])[0],dl&&dl.suggestedFilename(),'| nt after:',JSON.stringify(await p.inputValue('#nt')));await ctx.close()}
console.log('errors',errs);await b.close()})();
