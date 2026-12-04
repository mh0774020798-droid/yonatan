'use strict';
{
const MAIL='mh0774020798@gmail.com', PHONE='0733643012', GH='https://github.com/mh0774020798-droid/', PG='https://mh0774020798-droid.github.io/';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
const root=document.documentElement;
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('הועתק')}catch{toast('ההעתקה נחסמה. אפשר לסמן ולהעתיק ידנית')}};
const calm=()=>root.classList.contains('a-still')||matchMedia('(prefers-reduced-motion:reduce)').matches;

/* data */
const TOPICS=[
{id:'phone',t:'קו טלפוני',need:'קו טלפוני לארגון',h:'קו שעונה, מקריא ומנתב',p:'מערכות ימות המשיח ו-IVR: תפריטים, חיבור לנתונים ומענה קולי.',l:['תפריטים ושלוחות מסודרים','הקראת נתונים מתעדכנים','תמלול ומענה בעברית']},
{id:'app',t:'אפליקציה',need:'אפליקציה לנייד או למחשב',h:'אפליקציה שמתאימה לכם',p:'אנדרואיד, Windows ומק, עם ממשק עברי ואפשרות לעבודה בלי אינטרנט.',l:['ממשק מלא מימין לשמאל','עבודה גם ללא אינטרנט','קובץ התקנה מוכן']},
{id:'web',t:'אתר',need:'אתר תדמית או כלי באתר',h:'אתר מהיר ומסודר',p:'אתרי תדמית, דפי נחיתה וכלים שפועלים ישירות בדפדפן.',l:['מותאם לנייד ולמחשב','טופס פנייה שמגיע למייל','מצב כהה ונגישות']},
{id:'plug',t:'תוסף',need:'תוסף לפורום או לדפדפן',h:'תוסף שחוסך לצוות עבודה',p:'תוספים ל-NodeBB ולדפדפן: ניהול, עזרה לחברים ושיפורי תצוגה.',l:['הרשאות לפי קבוצות','עברית ואנגלית','הגדרות בממשק הניהול']},
{id:'auto',t:'אוטומציה',need:'לחסוך עבודה ידנית',h:'תהליך שרץ לבד',p:'חיבור בין מערכות, עיבוד קבצים, כתוביות ומשימות קבועות.',l:['הרצה מתוזמנת','חיבור בין שירותים','עיבוד קול, טקסט וקבצים']}];
const CATS={app:'אפליקציות',phone:'טלפוניה',web:'אתרים',plug:'תוספים',auto:'אוטומציה'};
const WORK=[
['ספוט-דוס','נגן אופליין לאנדרואיד, לווינדוס ולמק','app','#7d2f2b',GH+'apps/releases',null,'apps','<path d="M20 60V30M40 70V20M60 64V28M80 74V14M100 62V30M120 70V22M140 58V34"/>'],
['צ׳אט כשר','עוזר אישי בעברית שפועל במכשיר, ללא אינטרנט','app','#0b5f68',GH+'kosher-chat/releases',null,'kosher-chat','<path d="M40 22h80v34H74L58 70V56H40z"/><path d="M54 34h50M54 45h30"/>'],
['מסך מפוצל','הפעלת שתי אפליקציות זו לצד זו באנדרואיד','app','#5b4a1c',GH+'apps/releases',null,'apps','<rect x="56" y="10" width="48" height="66" rx="6"/><path d="M56 43h48M74 26h12M74 60h12"/>'],
['אתר הקו','ניתוב שלוחות של מוקד המערכות','phone','#274b7a',GH+'moked.hamarachot',PG+'moked.hamarachot/','moked.hamarachot','<circle cx="36" cy="43" r="9"/><path d="M45 43h26M71 43l24-24h26M71 43h50M71 43l24 24h26"/>'],
['נתוני בחירות לקו','נתונים מוכנים להקראה בקווי ימות המשיח','phone','#3f5a2e',GH+'bechirot-2026-yemot',null,'bechirot-2026-yemot','<path d="M30 72h100M42 72V44h16v28M72 72V24h16v48M102 72V36h16v36"/>'],
['מאסטרו','מעבדת מקצבים בדפדפן עם ייצוא MIDI','web','#80420f',GH+'miktzav',PG+'miktzav/','miktzav','<path d="M30 24h20M60 24h20M120 24h10M30 43h10M60 43h40M110 43h20M40 62h30M90 62h40"/>'],
['לוח קודים','בקשות, הצעות ושיתוף קודים','web','#4b3b6b',GH+'Claude-Code',PG+'Claude-Code/','Claude-Code','<path d="M60 24L40 43l20 19M100 24l20 19-20 19M86 18L74 68"/>'],
['פורום בוט','עוזר לחברי פורום NodeBB','plug','#0b4f56',GH+'nodebb-plugin-meatsvim-ai-bot',null,'nodebb-plugin-meatsvim-ai-bot','<rect x="50" y="24" width="60" height="42" rx="9"/><path d="M80 24V12M66 42v6M94 42v6M40 40v12M120 40v12"/>'],
['לוח ניהול','דיווחים, אישורים וחסימות בעמוד אחד','plug','#6d5310',GH+'nodebb-plugin-meatsvim-mod-panel',null,'nodebb-plugin-meatsvim-mod-panel','<path d="M80 10l32 11v20c0 17-14 27-32 34-18-7-32-17-32-34V21z"/><path d="M66 42l10 10 20-21"/>'],
['גשר לדפדפן','חיבור עוזר חכם לכרטיסייה נבחרת','plug','#24506b',GH+'gemini-browser-bridge',null,'gemini-browser-bridge','<path d="M20 64h120M34 64V40M126 64V40M34 40q46-32 92 0M58 64V30M80 64V25M102 64V30"/>'],
['סמלי מדיה','מקצר טקסט ארוך של קבצים בפורומים','plug','#7a3150',GH+'-',null,'-','<rect x="40" y="18" width="80" height="52" rx="6"/><path d="M40 60l24-22 18 16 14-12 24 22"/><circle cx="98" cy="32" r="5"/>'],
['יצירת כתוביות','כתוביות בעברית לקובצי וידאו','auto','#35463f',GH+'ktuvyot',null,'ktuvyot','<rect x="32" y="14" width="96" height="58" rx="6"/><path d="M46 52h36M90 52h24M54 62h52"/>']
].map(([t,d,c,color,repo,live,slug,art])=>({t,d,c,color,repo,live,slug,art}));

/* theme and accessibility */
const prefs=store.get('yn-prefs',{});
const applyPrefs=()=>{
 const th=prefs.theme||'auto';th==='auto'?delete root.dataset.theme:root.dataset.theme=th;
 root.style.fontSize=prefs.size?prefs.size+'%':'';
 ['contrast','links','still'].forEach(k=>root.classList.toggle('a-'+k,!!prefs[k]));
 $$('[data-a]').forEach(i=>i.checked=!!prefs[i.dataset.a]);
 $('#szOut').textContent=(prefs.size||100)+'%';store.set('yn-prefs',prefs)};
$('#themeBtn').onclick=()=>{prefs.theme=prefs.theme==='dark'?'light':'dark';applyPrefs();toast(prefs.theme==='dark'?'מצב כהה':'מצב בהיר')};
$$('[data-a]').forEach(i=>i.onchange=()=>{prefs[i.dataset.a]=i.checked;applyPrefs()});
$$('[data-sz]').forEach(b=>b.onclick=()=>{prefs.size=Math.min(150,Math.max(80,(prefs.size||100)+ +b.dataset.sz));applyPrefs();draw()});
$('#accReset').onclick=()=>{['size','contrast','links','still'].forEach(k=>delete prefs[k]);applyPrefs();draw()};
const acc=o=>{$('#acc').hidden=!o;$('#accBtn').setAttribute('aria-expanded',o)};
$('#accBtn').onclick=()=>acc($('#acc').hidden);

/* header */
const menu=o=>{$('#nav').classList.toggle('open',o);$('#menuBtn').setAttribute('aria-expanded',o)};
$('#menuBtn').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=e=>{if(e.target.closest('a'))menu(false)};
const secs=$$('#nav a').map(a=>[a,$(a.getAttribute('href'))]);
const onScroll=()=>{const m=root.scrollHeight-innerHeight,y=scrollY;$('#progress').style.transform=`scaleX(${m>0?y/m:0})`;$('#up').classList.toggle('on',y>700);
 let cur=null;secs.forEach(([a,s])=>{if(s.getBoundingClientRect().top<160)cur=a});secs.forEach(([a])=>a.classList.toggle('on',a===cur))};
addEventListener('scroll',onScroll,{passive:true});
const hr=new Date().getHours();
$('#greet').textContent=(hr<5?'לילה טוב':hr<12?'בוקר טוב':hr<17?'צהריים טובים':hr<21?'ערב טוב':'לילה טוב')+', כאן יונתן';
try{$('#hdate').textContent=new Intl.DateTimeFormat('he-IL-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch{}

/* switchboard */
let sel=0;
$('#needs').innerHTML=TOPICS.map((t,i)=>`<button role="tab" id="n${i}" aria-controls="answer"><span>${t.need}</span><i class="jack"></i></button>`).join('');
const needBtns=$$('#needs button');
const draw=()=>{
 const s=$('#cords'),b=s.getBoundingClientRect(),ans=$('#answer').getBoundingClientRect(),j=needBtns[sel].querySelector('.jack').getBoundingClientRect();
 const x1=j.left+j.width/2-b.left,y1=j.top+j.height/2-b.top,narrow=innerWidth<=700;
 const x2=narrow?b.width/2:ans.right-b.left,y2=narrow?b.height:ans.top+ans.height/2-b.top;
 const p=narrow?`M${x1} ${y1}C${x2} ${y1} ${x2} ${y1+30} ${x2} ${y2-8}`:`M${x1} ${y1}C${x1-(x1-x2)*.55} ${y1} ${x2+(x1-x2)*.45} ${y2} ${x2} ${y2}`;
 s.innerHTML=`<path id="cord" d="${p}" stroke="var(--blue)" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="5" fill="var(--blue)" stroke="none"/><circle cx="${x2}" cy="${y2}" r="8" fill="var(--card)" stroke="var(--blue)" stroke-width="3"/>`;
 return s};
const pick=(i,focus,anim=true)=>{sel=i;const t=TOPICS[i];
 needBtns.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});if(focus)needBtns[i].focus();
 $('#answer').setAttribute('aria-labelledby','n'+i);
 $('#answer').innerHTML=`<h2>${t.h}</h2><p>${t.p}</p><ul>${t.l.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn" data-topic="${t.id}">יש לי צורך כזה</button>`;
 draw();
 if(anim&&!calm()){const c=$('#cord'),L=c.getTotalLength();c.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],{duration:450,easing:'ease-out'})}};
needBtns.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowLeft:1,ArrowUp:-1,ArrowRight:-1}[e.key];if(d){e.preventDefault();pick((i+d+TOPICS.length)%TOPICS.length,true)}}});
pick(0,false,false);
const ro=new ResizeObserver(draw);ro.observe($('.board'));document.fonts?.ready.then(draw);

/* services, topics */
const SCENE={
phone:'<div class="sc ph"><span class="wave">'+'<i></i>'.repeat(18)+'</span><span class="keys">'+[1,2,3,4,5,6,7,8,9].map(n=>`<i>${n}</i>`).join('')+'</span></div>',
app:'<div class="sc ap"><span class="dev"><i></i><i></i><i></i><i></i><u></u></span><span class="dev two"><i></i><i></i><i></i><i></i><u></u></span></div>',
web:'<div class="sc we"><span class="brz"><i class="bar"></i><i class="ttl"></i><i class="ln"></i><i class="ln s"></i><i class="im"></i></span></div>',
plug:'<div class="sc pl"><span><i></i></span><span><i></i></span><span><i></i></span></div>',
auto:'<div class="sc au"><svg viewBox="0 0 240 110"><path class="tr" d="M30 55H90C120 55 110 22 140 22H205M90 55C120 55 110 88 140 88H205"/><path class="go" pathLength="100" d="M30 55H90C120 55 110 22 140 22H205"/><path class="go b" pathLength="100" d="M30 55H90C120 55 110 88 140 88H205"/><circle cx="30" cy="55" r="15"/><circle cx="210" cy="22" r="13"/><circle cx="210" cy="88" r="13"/></svg></div>'};
$('#svc').innerHTML=TOPICS.map(t=>`<article class="k-${t.id}"><div aria-hidden="true">${SCENE[t.id]}</div><h3>${t.h}</h3><p>${t.p}</p><button class="go" data-topic="${t.id}" aria-label="לפנייה בנושא ${t.t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 8v10h10"/></svg></button></article>`).join('');
$('#topics').innerHTML=TOPICS.concat({id:'other',t:'אחר'}).map(t=>`<label><input type="radio" name="topic" id="tp-${t.id}" value="${t.t}"><span>${t.t}</span></label>`).join('');
const goTopic=id=>{const r=$('#tp-'+id);if(r){r.checked=true;saveDraft()}$('#contact').scrollIntoView({behavior:calm()?'auto':'smooth'});setTimeout(()=>$('#name').focus({preventScroll:true}),500)};
document.addEventListener('click',e=>{const t=e.target.closest('[data-topic]');if(t){if($('#dlg').open)$('#dlg').close();goTopic(t.dataset.topic)}
 const c=e.target.closest('[data-copy]');if(c)copy(c.dataset.copy);
 const o=e.target.closest('[data-open]');if(o)openDoc(o.dataset.open);
 if(!e.target.closest('#acc,#accBtn'))acc(false)});

/* work */
let cat='all';const dates={};
$('#chips').innerHTML=[['all','הכול'],...Object.entries(CATS)].map(([k,v])=>`<button data-c="${k}" aria-pressed="${k==='all'}">${v}</button>`).join('');
const render=()=>{const q=$('#q').value.trim();const L=WORK.map((w,i)=>({w,i})).filter(({w})=>(cat==='all'||w.c===cat)&&(!q||(w.t+' '+w.d+' '+CATS[w.c]).includes(q)));
 $('#grid').innerHTML=L.map(({w,i})=>`<button class="proj" data-i="${i}" style="--c:${w.color}"><span class="art"><svg viewBox="0 0 160 86" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${w.art}</svg></span><span><u>${CATS[w.c]}</u><b>${w.t}</b><i>${w.d}</i></span></button>`).join('');$('#none').hidden=L.length>0};
const setCat=c=>{cat=c;$$('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));render()};
$('#chips').onclick=e=>{const b=e.target.closest('button');if(b)setCat(b.dataset.c)};
$('#q').oninput=render;$('#clear').onclick=()=>{$('#q').value='';setCat('all')};
const show=(title,html)=>{$('#dlgT').textContent=title;$('#dlgB').innerHTML=html;$('#dlg').showModal()};
const openWork=i=>{const w=WORK[i],d=dates[w.slug];show(w.t,`<p>${w.d}.</p><p>תחום: ${CATS[w.c]}</p>${d?`<p>עדכון אחרון בגיטהאב: ${d}</p>`:''}<div class="row">${w.live?`<a class="btn" href="${w.live}" target="_blank" rel="noopener">כניסה לאתר</a>`:''}<a class="btn line" href="${w.repo}" target="_blank" rel="noopener">${w.repo.endsWith('releases')?'להורדה':'לעמוד הפרויקט'}</a><button class="text" data-topic="${w.c}">רוצה משהו דומה</button></div>`)};
$('#grid').onclick=e=>{const b=e.target.closest('.proj');if(b)openWork(+b.dataset.i)};
render();
(async()=>{try{let c=store.get('yn-gh',null);if(!c||Date.now()-c.at>36e5){const r=await fetch('https://api.github.com/users/mh0774020798-droid/repos?per_page=100&sort=pushed');if(!r.ok)return;c={at:Date.now(),list:(await r.json()).map(x=>[x.name,x.pushed_at])};store.set('yn-gh',c)}
 const f=x=>new Date(x).toLocaleDateString('he-IL');c.list.forEach(([n,p])=>dates[n]=f(p));$('#live').textContent=`${c.list.length} מאגרים ציבוריים בגיטהאב. העדכון האחרון: ${f(c.list[0][1])}`}catch{}})();

/* documents */
const DOCS={privacy:['פרטיות','<p>הפרטים שתמלאו נשלחים למייל של יונתן דרך שירות FormSubmit, ומשמשים רק כדי לחזור אליכם. אין באתר פרסומות או מעקב.</p><p>טיוטת הטופס, ערכת הצבעים והגדרות הנגישות נשמרות בדפדפן שלכם בלבד. הגופנים נטענים מ-Google, ותאריכי העדכון מגיטהאב.</p><p>אפשר לפנות במייל או בטלפון בלי למלא את הטופס, ולבקש למחוק פנייה שנשלחה.</p>'],
access:['נגישות','<p>באתר אפשר להגדיל טקסט, להגביר ניגודיות, להדגיש קישורים ולעצור תנועה. אפשר לנווט במקלדת, והתוכן מסומן לקוראי מסך.</p><p>האתר לא עבר בדיקת נגישות רשמית. נתקלתם בקושי? <a href="tel:+972733643012"><bdi>073-364-3012</bdi></a>.</p>']};
const openDoc=k=>show(...DOCS[k]);

/* form */
const F=$('#form'),fields=['name','phone','email','when','how','msg'];
const topic=()=>$('[name=topic]:checked')?.value||'לא צוין';
const saveDraft=()=>store.set('yn-draft',{...Object.fromEntries(fields.map(k=>[k,$('#'+k).value])),topic:$('[name=topic]:checked')?.id});
const count=()=>$('#count').textContent=$('#msg').value.length+' / 2000';
const draft=store.get('yn-draft',null);if(draft){fields.forEach(k=>{if(draft[k])$('#'+k).value=draft[k]});if(draft.topic)try{$('#'+draft.topic).checked=true}catch{}}count();
F.addEventListener('input',e=>{saveDraft();count();if(e.target.getAttribute('aria-invalid'))check(e.target.id)});
const rules={name:v=>v.trim().length<2?'נא למלא שם':'',phone:v=>v&&!/^\+?[\d\s-]{9,16}$/.test(v)?'מספר הטלפון לא תקין':'',email:v=>v&&!/^\S+@\S+\.\S+$/.test(v)?'כתובת המייל לא תקינה':'',msg:v=>v.trim().length<10?'נא לפרט בכמה מילים':''};
const mark=(id,m)=>{const el=$('#'+id),em=id==='ok'?$('#okErr'):el.parentElement.querySelector('em');em.textContent=m;em.id=id==='ok'?'okErr':id+'Err';m?(el.setAttribute('aria-invalid','true'),el.setAttribute('aria-describedby',em.id)):el.removeAttribute('aria-invalid');return !m};
const check=id=>id==='ok'?mark('ok',$('#ok').checked?'':'נא לאשר'):rules[id]?mark(id,rules[id]($('#'+id).value)):true;
const validate=()=>{const bad=[...Object.keys(rules),'ok'].filter(k=>!check(k));
 if(!$('#phone').value&&!$('#email').value){mark('phone','נא למלא טלפון או מייל');bad.push('phone')}
 else{const need=$('#how').value==='מייל'?'email':'phone';if(!$('#'+need).value){mark(need,'זו הדרך שבחרת לחזרה');bad.push(need)}}
 if(bad.length)$('#'+bad[0]).focus();return !bad.length};
const body=ref=>`מספר פנייה: ${ref}\nנושא: ${topic()}\nשם: ${$('#name').value}\nטלפון: ${$('#phone').value||'-'}\nמייל: ${$('#email').value||'-'}\nמתי: ${$('#when').value}\nחזרה ב: ${$('#how').value}\n\n${$('#msg').value}`;
const newRef=()=>'Y-'+Date.now().toString(36).slice(-6).toUpperCase();
F.onsubmit=async e=>{e.preventDefault();const st=$('#status');st.textContent='';
 if(F._honey.value||!validate())return;
 const ref=newRef(),btn=$('#send'),ac=new AbortController(),to=setTimeout(()=>ac.abort(),20000);btn.disabled=true;btn.textContent='שולח...';
 try{const d={_subject:`פנייה מהאתר ${ref}: ${topic()}`,_template:'table',_captcha:'false','מספר פנייה':ref,'נושא':topic(),'שם':$('#name').value,'טלפון':$('#phone').value,'מתי':$('#when').value,'חזרה ב':$('#how').value,'פירוט':$('#msg').value};if($('#email').value)d.email=$('#email').value;
  const r=await fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
  const j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0;
  F.reset();store.del('yn-draft');count();st.textContent=`הפנייה נשלחה. מספר הפנייה: ${ref}`}
 catch{st.textContent='השליחה לא הצליחה, ומה שכתבת נשמר. אפשר ללחוץ על "שליחה מהמייל שלי", להעתיק את הנוסח או להתקשר: 073-364-3012'}
 clearTimeout(to);btn.disabled=false;btn.textContent='שליחת הפנייה'};
$('#viaMail').onclick=()=>{if(check('msg'))location.href=`mailto:${MAIL}?subject=${encodeURIComponent('פנייה מהאתר: '+topic())}&body=${encodeURIComponent(body(newRef()))}`;else $('#msg').focus()};
$('#copyMsg').onclick=()=>copy(body(newRef()));

/* prices in NIS, edit here */
const PRICES={
web:{t:'אתר',topic:'web',packs:[['דף נחיתה','עמוד אחד ממוקד עם טופס',250],['אתר תדמית','עד 6 חלקים, מותאם לנייד',450],['אתר עם ניהול','עריכת תוכן, הרשאות ומסד נתונים',800]],
 adds:[['מצב כהה ונגישות מורחבת',50],['כתיבת התוכן',100],['חיבור לטפסים ולמערכת קיימת',100],['שפה נוספת',100],['תחזוקה לשלושה חודשים',100]]},
app:{t:'תוכנה',topic:'app',packs:[['כלי קטן','פעולה אחת שחוסכת זמן',250],['אפליקציה או תוכנה','אנדרואיד או Windows, כמה מסכים',500],['מערכת מלאה','כמה משתמשים, שרת וממשק ניהול',900]],
 adds:[['עבודה ללא אינטרנט',100],['פלטפורמה נוספת',200],['חיבור לבינה מלאכותית',150],['התקנה והדרכה',50],['תחזוקה לשלושה חודשים',150]]},
phone:{t:'קו טלפוני',topic:'phone',packs:[['קו בסיסי','תפריט, שלוחות והקלטות',150],['קו מחובר','הקראת נתונים מתעדכנים',300],['קו חכם','תמלול ומענה בעברית',500]],
 adds:[['אתר ניתוב לשלוחות',150],['אימות מאזינים',100],['עדכון אוטומטי ממקור חיצוני',100],['דוחות למייל',50],['תחזוקה לשלושה חודשים',100]]}};
let qk='web',qp=1,qa=new Set();
const nis=n=>n.toLocaleString('he-IL')+' ₪',r50=n=>Math.round(n/50)*50;
const quote=()=>{const k=PRICES[qk],p=k.packs[qp],L=[[p[0],p[2]],...[...qa].map(i=>k.adds[i])];let sum=L.reduce((a,x)=>a+x[1],0);if($('#qRush').checked){const e=r50(sum*.25);L.push(['עבודה דחופה',e]);sum+=e}return{k,L,sum,max:r50(sum*1.25)}};
const bill=()=>{const q=quote();$('#bKind').textContent=q.k.t;$('#bLines').innerHTML=q.L.map(x=>`<li><span>${x[0]}</span><b>${nis(x[1])}</b></li>`).join('');$('#bSum').innerHTML=`<bdi>${q.sum.toLocaleString('he-IL')}</bdi> עד <bdi>${q.max.toLocaleString('he-IL')}</bdi> ₪`};
const drawQ=()=>{const k=PRICES[qk];
 $$('#qKind button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===qk));
 $('#qPacks').innerHTML=k.packs.map((p,i)=>`<label><input type="radio" name="pack" id="pk${i}" value="${i}" ${i===qp?'checked':''}><span><b>${p[0]}</b><i>${p[1]}</i><strong>החל מ־${nis(p[2])}</strong></span></label>`).join('');
 $('#qAdds').innerHTML=k.adds.map((a,i)=>`<label><input type="checkbox" id="ad${i}" value="${i}" ${qa.has(i)?'checked':''}><span>${a[0]}</span><b>${nis(a[1])}+</b></label>`).join('');bill()};
$('#qKind').innerHTML=Object.entries(PRICES).map(([k,v])=>`<button data-k="${k}">${v.t}</button>`).join('');
$('#qKind').onclick=e=>{const b=e.target.closest('button');if(b){qk=b.dataset.k;qp=1;qa=new Set();drawQ()}};
$('#qPacks').onchange=e=>{qp=+e.target.value;bill()};
$('#qAdds').onchange=e=>{const i=+e.target.value;e.target.checked?qa.add(i):qa.delete(i);bill()};
$('#qRush').onchange=bill;
const quoteText=()=>{const q=quote();return `הצעת מחיר ראשונית: ${q.k.t}\n${q.L.map(x=>`- ${x[0]}: ${nis(x[1])}`).join('\n')}\nהערכה: ${nis(q.sum)} עד ${nis(q.max)}`};
$('#qCopy').onclick=()=>copy(quoteText());
$('#qSend').onclick=()=>{const m=$('#msg'),old=m.value.replace(/\n*הצעת מחיר ראשונית:[\s\S]*?הערכה: .*/,'').trim();m.value=((old?old+'\n\n':'')+quoteText()).slice(0,2000);count();goTopic(PRICES[qk].topic)};
drawQ();

/* extras */
$('#vcard').onclick=()=>{const v=`BEGIN:VCARD\r\nVERSION:3.0\r\nN;CHARSET=UTF-8:;יונתן;;;\r\nFN;CHARSET=UTF-8:יונתן\r\nORG;CHARSET=UTF-8:מוקד המערכות\r\nTEL;TYPE=WORK:${PHONE}\r\nEMAIL:${MAIL}\r\nEND:VCARD\r\n`,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/vcard'}));a.download='yonatan.vcf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#share').onclick=async()=>{const u=location.href.split('#')[0];if(navigator.share){try{await navigator.share({title:document.title,url:u})}catch{}}else copy(u)};
const CMD=[...$$('#nav a').map(a=>[a.textContent,()=>$(a.getAttribute('href')).scrollIntoView()]),['יצירת קשר',()=>$('#contact').scrollIntoView()],['העתקת טלפון',()=>copy(PHONE)],['העתקת מייל',()=>copy(MAIL)],['החלפת ערכת צבעים',()=>$('#themeBtn').click()],['נגישות',()=>setTimeout(()=>acc(true))],...WORK.map((w,i)=>[w.t+' · '+w.d,()=>openWork(i)])];
let hits=[],at=0;
const cmdList=()=>{const q=$('#cmdQ').value.trim();hits=CMD.filter(c=>c[0].includes(q));at=Math.max(0,Math.min(at,hits.length-1));$('#cmdL').innerHTML=hits.length?hits.map((c,i)=>`<li><button data-k="${i}" class="${i===at?'on':''}">${c[0]}</button></li>`).join(''):'<li>אין תוצאות</li>';$('#cmdL .on')?.scrollIntoView({block:'nearest'})};
const run=i=>{if(!hits[i])return;$('#cmd').close();hits[i][1]()};
const openCmd=()=>{if($('#cmd').open||$('#dlg').open)return;$('#cmdQ').value='';at=0;cmdList();$('#cmd').showModal();$('#cmdQ').focus()};
$('#cmdBtn').onclick=openCmd;$('#cmdQ').oninput=()=>{at=0;cmdList()};
$('#cmdQ').onkeydown=e=>{if(e.key==='ArrowDown'){at++;cmdList();e.preventDefault()}if(e.key==='ArrowUp'){at--;cmdList();e.preventDefault()}if(e.key==='Enter'){e.preventDefault();run(at)}};
$('#cmdL').onclick=e=>{const b=e.target.closest('button');if(b)run(+b.dataset.k)};
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){e.preventDefault();openCmd()}if(e.key==='Escape'){acc(false);menu(false)}});
applyPrefs();onScroll();

/* hero: a bundle of lines that follows the pointer */
{const W=$('#word'),words=['קו טלפוני?','אפליקציה?','אתר?','תוסף?','אוטומציה?'];let w=0;
setInterval(()=>{if(calm()||document.hidden||scrollY>innerHeight)return;
 W.animate([{translate:'0 0'},{translate:'0 -105%'}],{duration:320,easing:'cubic-bezier(.7,0,.9,.3)',fill:'forwards'}).onfinish=()=>{w=(w+1)%words.length;W.textContent=words[w];W.animate([{translate:'0 105%'},{translate:'0 0'}],{duration:520,easing:'cubic-bezier(.1,.9,.2,1)',fill:'forwards'})}},2800);
const c=$('#flow'),x=c.getContext('2d');let cw=0,ch=0,mx=.5,my=.5,tx=.5,ty=.5,t=0,raf=0,seen=true;
const N=()=>cw<700?34:64;
const paint=()=>{x.clearRect(0,0,cw,ch);const n=N(),dark=getComputedStyle(root).colorScheme==='dark';x.lineWidth=cw<700?1.1:1.4;
 const g=x.createLinearGradient(0,0,cw,0);[['0','#ff5c3d'],['.3','#ff3d9a'],['.58','#2347ff'],['.82','#00b4d8'],['1','#19c37d']].forEach(([o,k])=>g.addColorStop(+o,k));x.strokeStyle=g;
 const knot=cw*(.5+(mx-.5)*.35),ky=ch*(cw<700?.8:.72)+(my-.5)*90;
 for(let i=0;i<n;i++){const u=i/(n-1)-.5,ph=t*.55+i*.075;x.globalAlpha=(dark?.75:.6)*(1-Math.abs(u)*1.1);
  const a=ky+u*ch*.95+Math.sin(ph)*34,b=ky+u*ch*1.05+Math.cos(ph*.9)*34,m=ky+u*34+Math.sin(ph*1.3)*10;
  x.beginPath();x.moveTo(-10,a);x.bezierCurveTo(knot*.45,a,knot*.62,m,knot,m);x.bezierCurveTo(knot+(cw-knot)*.38,m,knot+(cw-knot)*.55,b,cw+10,b);x.stroke()}
 x.globalAlpha=1};
const tick=()=>{raf=0;if(!seen||document.hidden)return;mx+=(tx-mx)*.06;my+=(ty-my)*.06;t+=.016;paint();if(!calm())raf=requestAnimationFrame(tick)};
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);cw=c.clientWidth;ch=c.clientHeight;c.width=cw*d;c.height=ch*d;x.setTransform(d,0,0,d,0,0);paint();wake()}).observe(c);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake()}).observe(c);
document.addEventListener('visibilitychange',wake);new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['class','data-theme']});
$('.hero').addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();tx=(e.clientX-b.left)/b.width;ty=(e.clientY-b.top)/b.height});
/* project cards tilt toward the pointer */
if(matchMedia('(hover:hover)').matches){let last;$('#grid').addEventListener('pointermove',e=>{const p=e.target.closest('.proj');if(last&&last!==p)last.style.transform='';last=p;if(!p||calm())return;const b=p.getBoundingClientRect();p.style.transform=`perspective(900px) rotateX(${((e.clientY-b.top)/b.height-.5)*-9}deg) rotateY(${((e.clientX-b.left)/b.width-.5)*9}deg)`});$('#grid').addEventListener('pointerleave',()=>{if(last)last.style.transform=''})}}
}
