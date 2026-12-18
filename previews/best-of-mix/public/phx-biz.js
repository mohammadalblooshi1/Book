/* PHONIEX · "What's your business?": adapts a sample booking page, WhatsApp chat
   and reminders to any business the visitor types. Runs in the browser only;
   nothing typed here is sent anywhere. Durations only, never prices. */
(function(){
const K=[
 {k:/salon|hair|beaut|nail|spa|barber|makeup|lash|brow|صالون|حلاق|تجميل|مكياج|سبا|أظافر|شعر/i,en:{n:'Salon',s:[['Haircut and styling','45 min'],['Nails','60 min'],['Bridal makeup','90 min']],q:'Is there a slot on Thursday evening?',a:'Yes, 7:00 pm is free with Mariam. Shall I book it?',r:['The evening before','“See you tomorrow at 7:00 pm. Reply 1 to confirm.”'],r2:['Three weeks later','“Time for a refresh? Book your next visit.”']},
  ar:{n:'صالون',s:[['قص وتسريح','٤٥ دقيقة'],['أظافر','٦٠ دقيقة'],['مكياج عروس','٩٠ دقيقة']],q:'عندكم موعد الخميس المسا؟',a:'إي، الساعة ٧ فاضي مع مريم. أحجزه لج؟',r:['ليلة قبل','«نشوفج باكر الساعة ٧. ردّي ١ للتأكيد.»'],r2:['بعد ٣ أسابيع','«حان وقت التجديد؟ احجزي زيارتج الجاية.»']}},
 {k:/hospital|clinic|dent|doctor|medic|physio|derma|health|مستشفى|عيادة|أسنان|طبيب|دكتور|علاج|صحة/i,en:{n:'Clinic',s:[['Consultation','20 min'],['Follow-up visit','15 min'],['Dental cleaning','40 min']],q:'Can I see the doctor on Sunday morning?',a:'Sunday 10:30 am is available. Please bring your Emirates ID.',r:['The day before','“Your appointment is tomorrow at 10:30 am. Reply 1 to confirm or 2 to change.”'],r2:['After the visit','“How are you feeling? Book your follow-up when you’re ready.”']},
  ar:{n:'عيادة',s:[['استشارة','٢٠ دقيقة'],['مراجعة','١٥ دقيقة'],['تنظيف أسنان','٤٠ دقيقة']],q:'أقدر أشوف الدكتور الأحد الصبح؟',a:'الأحد ١٠:٣٠ الصبح متوفر. لا تنسى الهوية.',r:['يوم قبل','«موعدك باكر الساعة ١٠:٣٠. رد ١ للتأكيد أو ٢ للتغيير.»'],r2:['بعد الزيارة','«شحالك الحين؟ احجز المراجعة وقت ما تبي.»']}},
 {k:/wedding|event|party|planner|venue|catering|عرس|زفاف|مناسب|حفل|فعالي|قاعة|ضيافة/i,en:{n:'Events',s:[['Wedding','Full day'],['Engagement','Evening'],['Family gathering','Afternoon']],q:'We need a hall for 150 guests in March.',a:'Noted: 150 guests in March. Separate men’s and women’s sections?',r:['One month before','“Final guest count is due this week.”'],r2:['The day before','“Setup starts tomorrow at 4:00 pm.”']},
  ar:{n:'تنظيم مناسبات',s:[['عرس','يوم كامل'],['ملكة','مسا'],['عزيمة عيلة','عصر']],q:'نبا قاعة لـ ١٥٠ ضيف في مارس.',a:'تمام: ١٥٠ ضيف في مارس. تبون قسم رياييل وقسم حريم؟',r:['قبل شهر','«العدد النهائي للضيوف مطلوب هالأسبوع.»'],r2:['يوم قبل','«التجهيز يبدا باكر الساعة ٤ العصر.»']}},
 {k:/univers|college|school|academ|tutor|course|student|institute|جامع|كلي|مدرس|أكاديمي|دروس|معهد|طالب|دورة/i,en:{n:'University',s:[['Advisor meeting','30 min'],['Admissions visit','45 min'],['Office hours','15 min']],q:'I need to meet my advisor before registration.',a:'Dr. Huda has Tuesday 11:00 am free. Shall I book it?',r:['Two days before','“Registration closes Thursday. Your advisor meeting is Tuesday.”'],r2:['After the meeting','“Here are the action items from your meeting.”']},
  ar:{n:'جامعة',s:[['لقاء المرشد','٣٠ دقيقة'],['زيارة القبول','٤٥ دقيقة'],['ساعات مكتبية','١٥ دقيقة']],q:'أبا أقابل مرشدي قبل التسجيل.',a:'د. هدى فاضية الثلاثا ١١ الصبح. أحجزه لك؟',r:['قبل يومين','«التسجيل يسكّر الخميس. لقاءك ويّا المرشد الثلاثا.»'],r2:['بعد اللقاء','«هذي المهام اللي اتفقتوا عليها.»']}},
 {k:/compan|corporat|office|hr|firm|consult|bank|real estate|شرك|مكتب|موارد|استشار|بنك|عقار/i,en:{n:'Company',s:[['Client meeting','45 min'],['Interview','30 min'],['Site visit','60 min']],q:'Can we meet the team next week?',a:'Wednesday 2:00 pm suits everyone. I’ll send the invite and take the minutes.',r:['One hour before','“Meeting at 2:00 pm, room 3. Agenda attached.”'],r2:['After the meeting','“Your action items, each sent to its owner.”']},
  ar:{n:'شركة',s:[['اجتماع عميل','٤٥ دقيقة'],['مقابلة','٣٠ دقيقة'],['زيارة موقع','٦٠ دقيقة']],q:'نقدر نقابل الفريق الأسبوع الياي؟',a:'الأربعا الساعة ٢ يناسب الكل. بطرّش الدعوة وبكتب المحضر.',r:['قبل ساعة','«الاجتماع الساعة ٢، قاعة ٣. الأجندة مرفقة.»'],r2:['بعد الاجتماع','«مهامك، كل مهمة لصاحبها.»']}},
 {k:/restaurant|cafe|café|coffee|food|kitchen|bakery|مطعم|كافيه|قهوة|مقهى|مخبز|أكل/i,en:{n:'Restaurant',s:[['Table for 2','1 hr 30 min'],['Family table','2 hr'],['Private majlis','3 hr']],q:'Table for six on Friday after Maghrib?',a:'Friday 6:30 pm, family section, is free. Shall I hold it?',r:['Two hours before','“Your table for six is ready at 6:30 pm.”'],r2:['The next day','“Thank you for visiting. How was everything?”']},
  ar:{n:'مطعم',s:[['طاولة لشخصين','ساعة ونص'],['طاولة عيلة','ساعتين'],['مجلس خاص','٣ ساعات']],q:'طاولة لستة الجمعة بعد المغرب؟',a:'الجمعة ٦:٣٠ في قسم العوايل فاضي. أحجزه؟',r:['قبل ساعتين','«طاولتكم لستة جاهزة الساعة ٦:٣٠.»'],r2:['ثاني يوم','«مشكورين على زيارتكم. شو رايكم؟»']}},
 {k:/gym|fitness|trainer|yoga|pilates|sport|swim|نادي|رياض|مدرب|يوغا|سباحة|لياقة/i,en:{n:'Fitness',s:[['Personal training','60 min'],['Trial class','45 min'],['Body assessment','30 min']],q:'Any morning sessions this week?',a:'Tomorrow 7:00 am with Coach Saif is open.',r:['The night before','“Training at 7:00 am. Bring water!”'],r2:['After 3 missed days','“We miss you. Book your next session?”']},
  ar:{n:'نادي رياضي',s:[['تدريب شخصي','٦٠ دقيقة'],['حصة تجربة','٤٥ دقيقة'],['قياس الجسم','٣٠ دقيقة']],q:'في حصص الصبح هالأسبوع؟',a:'باكر الساعة ٧ ويّا الكوتش سيف متوفر.',r:['ليلة قبل','«التمرين الساعة ٧. لا تنسى الماي!»'],r2:['بعد ٣ أيام غياب','«اشتقنا لك. تحجز الحصة الياية؟»']}},
 {k:/car|garage|auto|wash|tyre|tire|mechanic|سيار|كراج|غسيل|ورشة|إطار/i,en:{n:'Car service',s:[['Car wash','30 min'],['Oil change','45 min'],['Full service','3 hr']],q:'Can you service my car on Saturday?',a:'Saturday 9:00 am is free. We can pick it up from home.',r:['The day before','“We’ll collect your car tomorrow at 9:00 am.”'],r2:['In 5,000 km','“Your next service is due soon.”']},
  ar:{n:'خدمة سيارات',s:[['غسيل','٣٠ دقيقة'],['تغيير زيت','٤٥ دقيقة'],['صيانة كاملة','٣ ساعات']],q:'تقدرون تسوون صيانة لسيارتي السبت؟',a:'السبت ٩ الصبح فاضي. نقدر نستلمها من البيت.',r:['يوم قبل','«بنستلم سيارتك باكر الساعة ٩ الصبح.»'],r2:['بعد ٥٠٠٠ كم','«موعد الصيانة الياية قرّب.»']}},
 {k:/photo|video|studio|design|تصوير|مصور|استوديو|تصميم/i,en:{n:'Studio',s:[['Portrait session','60 min'],['Event coverage','Half day'],['Product shoot','2 hr']],q:'Are you free for a family shoot in the park?',a:'Friday 4:30 pm, golden hour, is free.',r:['The day before','“Shoot tomorrow at 4:30 pm. Matching colours look great!”'],r2:['One week later','“Your photos are ready to view.”']},
  ar:{n:'استوديو',s:[['جلسة تصوير','٦٠ دقيقة'],['تغطية مناسبة','نص يوم'],['تصوير منتجات','ساعتين']],q:'فاضين لتصوير عيلة في الحديقة؟',a:'الجمعة ٤:٣٠ العصر، وقت الغروب، فاضي.',r:['يوم قبل','«التصوير باكر ٤:٣٠. الألوان المتناسقة تطلع حلوة!»'],r2:['بعد أسبوع','«صوركم جاهزة.»']}}
];
const GEN={en:{s:[['First visit','30 min'],['Standard appointment','60 min'],['Follow-up','20 min']],q:'Do you have anything tomorrow?',a:'Tomorrow 11:00 am is free. Shall I book it for you?',r:['The day before','“See you tomorrow at 11:00 am. Reply 1 to confirm.”'],r2:['After the visit','“Thank you! Book your next visit anytime.”']},
 ar:{s:[['زيارة أولى','٣٠ دقيقة'],['موعد عادي','٦٠ دقيقة'],['متابعة','٢٠ دقيقة']],q:'عندكم شي باكر؟',a:'باكر الساعة ١١ الصبح فاضي. أحجزه لك؟',r:['يوم قبل','«نشوفك باكر الساعة ١١. رد ١ للتأكيد.»'],r2:['بعد الزيارة','«مشكور! احجز زيارتك الياية وقت ما تبي.»']}};
const CH={en:['Salon','Clinic','Hospital','Wedding planner','University','Company','Restaurant','Gym','Car service','Tutor'],
          ar:['صالون','عيادة','مستشفى','منظّمة أعراس','جامعة','شركة','مطعم','نادي رياضي','خدمة سيارات','مدرّس']};
const $=s=>document.querySelector(s);
const isEn=()=>document.documentElement.lang!=='ar';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let last='';
function pick(q){const m=K.find(x=>x.k.test(q));return m}
function render(q){const box=$('#bDemo');if(!box)return;q=(q||'').trim();if(!q){box.hidden=true;return}
 last=q;const en=isEn(),L=en?'en':'ar',m=pick(q),d=m?m[L]:GEN[L];const nm=q.length>2?q:(m?m[L].n:q);
 const T=en?{bp:'Your booking page',st:'Step 1 of 3',wa:'WhatsApp, answered for you',rm:'Reminders for your customers',note:'This is a sample made in your browser from what you typed. Nothing was sent.',build:'Build my real page →',ex:'Example'}
          :{bp:'صفحة الحجز مالك',st:'الخطوة ١ من ٣',wa:'واتساب، يرد عنك',rm:'تذكير لعملائك',note:'هذا مثال مسوّى في متصفحك من اللي كتبته. ما انرسل شي.',build:'سوّ صفحتي الحقيقية ←',ex:'مثال'};
 box.innerHTML=`<div><h4>${T.bp}<small>${T.st}</small></h4><div class="bk-n">${esc(nm)}</div>${d.s.map((x,i)=>`<div class="bk-s${i?'':' on'}">${esc(x[0])}<span>${esc(x[1])}</span></div>`).join('')}<div class="bk-t"><i>10:00</i><i class="on">16:30</i><i>19:00</i></div></div>
 <div><h4>${T.wa}</h4><div class="wa"><p class="me">${esc(d.q)}</p><p>${esc(d.a)}</p></div></div>
 <div><h4>${T.rm}</h4><div class="rm"><div><i>1</i><p style="margin:0"><b>${esc(d.r[0])}</b><span>${esc(d.r[1])}</span></p></div><div><i>2</i><p style="margin:0"><b>${esc(d.r2[0])}</b><span>${esc(d.r2[1])}</span></p></div></div></div>
 <p class="bnote">${T.note} <a href="/builder.html?type=${encodeURIComponent(q)}">${T.build}</a></p>`;
 box.hidden=false;
 document.querySelectorAll('#bChips button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===q)));}
function chips(){const c=$('#bChips');if(!c)return;const L=isEn()?'en':'ar';c.innerHTML=CH[L].map(x=>`<button type="button">${x}</button>`).join('');
 c.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('#bizIn').value=b.textContent;render(b.textContent);fly('biz')});
 $('#bizIn').placeholder=isEn()?'e.g. dental clinic, car wash, university':'مثلاً: عيادة أسنان، غسيل سيارات، جامعة';}
/* the phoenix flies to the door you point at */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fly(which){const p=$('#dphx'),dd=$('#dd');if(!p||!dd)return;const d=dd.querySelector(`[data-door="${which}"]`);if(!d)return;
 dd.querySelectorAll('.door').forEach(x=>x.classList.toggle('on',x===d));
 const r=dd.getBoundingClientRect(),q=d.getBoundingClientRect();const x=q.left-r.left+q.width/2-48;
 const back=p.dataset.x&&+p.dataset.x>x;p.dataset.x=x;
 p.style.transform=`translateX(${x}px)${back?' scaleX(-1)':''}`;}
function init(){if(!$('#bizF'))return;chips();
 $('#bizF').addEventListener('submit',e=>{e.preventDefault();render($('#bizIn').value);fly('biz')});
 document.querySelectorAll('#dd .door').forEach(d=>{['mouseenter','focusin'].forEach(ev=>d.addEventListener(ev,()=>fly(d.dataset.door)))});
 if(!reduce){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();fly('me');setTimeout(()=>fly('biz'),1600)}},{threshold:.4});io.observe($('#dd'))}else fly('biz');
 addEventListener('resize',()=>{const on=document.querySelector('#dd .door.on');if(on)fly(on.dataset.door)});
 new MutationObserver(()=>{chips();if(last)render(last)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
