const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,f,say,k] of [[1280,'_bk-test.html','not now, maybe later','t'],[390,'_bk-test-ar.html','مب الحين، ذكرني','m'],[390,'_bk-test.html','remind me later','w'],[1280,'_bk-test-ar.html','بحجز بعدين، فكرني','t']]){const p=await b.newPage({viewport:{width:w,height:900},acceptDownloads:true});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
await p.locator('.cbf').first().click();await p.waitForTimeout(300);await p.fill('.cbi input',say);await p.press('.cbi input','Enter');await p.waitForTimeout(500);
const ask=await p.$$eval('.cbb',x=>x[x.length-1].textContent);const chips=await p.$$eval('.cbc button',x=>x.map(b=>b.getAttribute('data-a')+'='+b.textContent));
let ics='',done='';if(chips.some(c=>c.startsWith('rl:'))){const [dl]=await Promise.all([p.waitForEvent('download',{timeout:5000}).catch(()=>null),p.click('.cbc [data-a="rl:'+k+'"]')]);if(dl){ics=fs.readFileSync(await dl.path(),'utf8')}await p.waitForTimeout(300);done=await p.$$eval('.cbb',x=>x[x.length-1].textContent)}
await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run(document.querySelector('.cbw,.cb')||document,{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));
console.log(w,f,'\n ask:',ask,'\n chips:',chips.join(' | '),'\n done:',done,'\n ics:',(ics.match(/DTSTART:\S+|SUMMARY:[^\r]+|URL:\S+/g)||[]).join(' ; '),'axe',v.length?v.slice(0,2):'none');await p.close()}
console.log('errors',errs);await b.close()})();
