const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
for(const [f,w,msgs] of [['_bk-test.html',1280,['Haircut maybe Thursday at 6pm','Actually Thursday at 7pm']],['_bk-test-ar.html',390,['أبا قص شعر يمكن الخميس الساعة 6 المسا']],['_bk-test.html',390,['Haircut on Thursday at 6pm']]]){
const p=await (await b.newContext({viewport:{width:w,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:3330/'+f);await p.waitForTimeout(800);
const fab=await p.$('.cbf, [data-cbopen], .cbfab');if(fab)await fab.click();await p.waitForTimeout(300);const inp=await p.$('.cbp input, .cbp textarea');
for(const m of msgs){await inp.fill(m);await inp.press('Enter');await p.waitForTimeout(900);
console.log(w,JSON.stringify(m),'\n  bot:',(await p.$$eval('.cbp .cbb',x=>x.slice(-3).map(e=>e.innerText.replace(/\n+/g,' ')).join(' || '))).slice(0,420),'\n  unsure:',JSON.stringify(await p.evaluate(()=>window.PHX_unsure)))}
}
console.log('errors',errs);await b.close()})();
