const {chromium}=require('playwright');const fs=require('fs');const S=process.argv[2];const AX=fs.readFileSync(S+'/axe/node_modules/axe-core/axe.min.js','utf8');(async()=>{const b=await chromium.launch();const errs=[];
const EN='Welcome everyone. We looked at three venues for the gala. We agreed to book the Al Noor hall for 12 March. Sara will call the caterer by Thursday. Omar needs to send the guest list tomorrow. The budget stays the same as last year.';
const AR='هلا بالجميع. شفنا ثلاث قاعات للحفلة. اتفقنا نحجز قاعة النور يوم 12 مارس. سارة بتتصل بالمطعم قبل الخميس. لازم عمر يرسل قائمة الضيوف باچر.';
for(const [w,lang,tr,qs] of [[1280,'en',EN,['What did we decide about the hall?','who calls the caterer','parking']],[390,'ar',AR,['شو اتفقنا عن القاعة؟','منو بيرسل قائمة الضيوف','المواقف']]]){
const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(l=>{localStorage.setItem('phx_lang',l);localStorage.removeItem('phx_minutes')},lang);
await p.goto('http://localhost:3330/room.html');await p.waitForTimeout(1000);await p.evaluate(()=>{let x=document.getElementById('p-minutes');while(x&&x!==document.body){x.hidden=false;if(getComputedStyle(x).display==='none')x.style.display='block';x=x.parentElement}});await p.waitForTimeout(300);
await p.fill('#trans',tr);await p.dispatchEvent('#trans','input');await p.click('#mkMin');await p.waitForTimeout(1500);
const msg=await p.$eval('#mMsg',e=>e.textContent);const doc=(await p.$eval('#minOut',e=>e.innerText)).slice(0,300).replace(/\n/g,' | ');
console.log(w,lang,'msg:',msg,'\n DOC:',doc,'\n note:',await p.$eval('#askMn',e=>e.textContent));
for(const q of qs){await p.fill('#askMq',q);await p.press('#askMq','Enter');await p.waitForTimeout(200);console.log(' Q',q,'=>',(await p.$eval('#askMout',e=>e.innerText)).replace(/\n/g,' / ').slice(0,260))}
await p.locator('#askM').screenshot({path:S+'/askm-'+w+'.png'});await p.addScriptTag({content:AX});const v=await p.evaluate(async()=>(await axe.run('#askM',{runOnly:['wcag2a','wcag2aa']})).violations.flatMap(x=>x.nodes.map(n=>x.id+' '+n.target)));console.log(' axe',v.length?v:'none','sx',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await p.close()}
console.log('errors',errs);await b.close()})();
