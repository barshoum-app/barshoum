// Barshoum - base: data, icons, helpers
const $=s=>document.querySelector(s);
const P=(d,x='')=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}${x}</svg>`;
const ICONS={
 zap:P('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor"/>'),
 wrench:P('<path d="M14.7 6.3a5.5 5.5 0 0 0-7.5 7.5L3 17.5V21h3.5l3.7-4.2a5.5 5.5 0 0 0 7.5-7.5l-3 3-2.5-2.5z"/>'),
 steth:P('<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>'),
 pill:P('<path d="M10.5 20.5a4.95 4.95 0 0 1-7-7l10-10a4.95 4.95 0 0 1 7 7z"/><path d="M8.5 8.5l7 7"/>'),
 saw:P('<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
 bag:P('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'),
 truck:P('<rect x="1" y="4" width="14" height="11" rx="1"/><path d="M15 8h4l3 3v4h-7z"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="18" cy="17.5" r="2"/>'),
 siren:P('<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 21h14M12 3v2M4 8l1.5 1M20 8l-1.5 1"/>'),
 food:P('<path d="M4 11h16a8 8 0 0 0-16 0z"/><path d="M3 15h18M5 19h14"/>'),
 star:P('<polygon points="12 2 15.1 8.6 22 9.3 16.8 14 18.2 21 12 17.5 5.8 21 7.2 14 2 9.3 8.9 8.6" fill="currentColor"/>'),
 bell:P('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
 home:P('<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'),
 compass:P('<circle cx="12" cy="12" r="10"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9" fill="currentColor"/>'),
 news:P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5M8 13h8M8 16h5"/>'),
 user:P('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>'),
 search:P('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.7-4.7"/>'),
 phone:P('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7A2 2 0 0 1 22 16.9z"/>'),
 chat:P('<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>'),
 clock:P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 pin:P('<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
 plus:P('<path d="M12 5v14M5 12h14"/>'),
 edit:P('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
 trash:P('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>'),
 back:P('<path d="M9 6l6 6-6 6"/>'),
 build:P('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>'),
 logout:P('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
 lock:P('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')
};
const ICN={'كهرباء':'zap','سباكة':'wrench','أطباء':'steth','صيدليات':'pill','نجارة':'saw','محلات':'bag','مواصلات':'truck','طوارئ':'siren'};
const ICON_CHOICES=[['star','نجمة'],['zap','كهرباء'],['wrench','صيانة'],['steth','طب'],['pill','دواء'],['saw','حرفة'],['bag','تسوق'],['truck','نقل'],['siren','طوارئ'],['food','مطاعم'],['build','بناء']];
const DEF={cats:Object.keys(ICN).map((n,i)=>({id:i+1,name:n,i:ICN[n]})),
 provs:[
 {id:1,cat:1,name:'أستاذ محمد فرغلي',spec:'تأسيس وصيانة',phone:'01000000001',wa:'01000000001',addr:'عزبة المدرسة',hours:'8 ص - 9 م',on:true,vis:true},
 {id:2,cat:1,name:'أستاذ علاء حسن',spec:'كهرباء منازل',phone:'01000000002',wa:'01000000002',addr:'شارع الجمعية',hours:'9 ص - 8 م',on:true,vis:true},
 {id:3,cat:2,name:'أستاذ رضا السباك',spec:'تركيب وإصلاح',phone:'01000000003',wa:'01000000003',addr:'المنطقة الغربية',hours:'8 ص - 6 م',on:false,vis:true},
 {id:4,cat:3,name:'الدكتور عبدالحافظ سليم',spec:'عيادة باطنة',phone:'01000000004',wa:'01000000004',addr:'شارع الجمعية',hours:'5 م - 10 م',on:true,vis:true},
 {id:5,cat:4,name:'صيدلية الشفاء',spec:'صيدلية 24 ساعة',phone:'01000000005',wa:'01000000005',addr:'ميدان البلد',hours:'24 ساعة',on:true,vis:true}],
 proj:JSON.parse(JSON.stringify(PROJ_DEF)),
 ticker:['أهلاً بيك في تطبيق برشوم، قرية نموذجية','تابع مشروعات برشوم من الصفحة الرئيسية','لإضافة خبر جديد ادخل لوحة التحكم (أخبار تجريبية)'],
 pin:'1234'};
let D=JSON.parse(localStorage.getItem('barshoum2')||'null')||JSON.parse(JSON.stringify(DEF));
['proj','ticker'].forEach(k=>{if(!D[k])D[k]=DEF[k]});
let admin=sessionStorage.getItem('adm')==='1';
let save=()=>localStorage.setItem('barshoum2',JSON.stringify(D));
const nid=a=>Math.max(0,...a.map(x=>x.id))+1;
const cat=id=>D.cats.find(c=>c.id==id)||{name:'',i:'star'};
const EMO={zap:'⚡',wrench:'🔧',steth:'🩺',pill:'💊',saw:'🔨',bag:'🛒',truck:'🚌',siren:'🚑',food:'🍽️',star:'⭐',build:'🏗️'};
let cico=c=>EMO[c.i]?`<span style="font-size:28px;line-height:1">${EMO[c.i]}</span>`:(c.i&&c.i.length<4?`<span style="font-size:28px;line-height:1">${c.i}</span>`:`<span style="font-size:28px;line-height:1">⭐</span>`);
const NAV=on=>`<div class="nav">${[['home','home','الرئيسية'],['explore','compass','استكشف'],['news','news','الأخبار'],['account','user','حسابي']].map(i=>`<a class="nv ${on==i[0]?'on':''}" href="#${i[0]}">${ICONS[i[1]]}${i[2]}</a>`).join('')}</div>`;
const HD=t=>`<div class="sb"></div><div class="hd"><a class="bk" href="javascript:history.back()">${ICONS.back}</a><h2>${t}</h2></div>`;
const TICK=()=>D.ticker.length?`<div class="tick"><span class="tk">جديد</span><div class="tw"><div class="tm2" style="animation-duration:${Math.max(16,D.ticker.join('   ').length*0.3)}s">${[...D.ticker,...D.ticker].map(x=>`<span>${x}</span>`).join('')}</div></div></div>`:'';
const isSample=p=>!!p.sample||/^0100000000\d$/.test(p.phone||'');
const prov=p=>`<div class="card pv"><div class="t">${cico(cat(p.cat))}</div><div><div class="nm">${p.name}<span class="bd ${p.on?'':'off'}">${p.on?'متاح':'مشغول'}</span>${isSample(p)?'<span class="bd off">نموذج تجريبي</span>':''}</div><div class="s"><b>${cat(p.cat).name}</b> · ${p.spec} · ${p.addr}</div><div class="tm">${ICONS.clock}${p.hours||''}</div></div><div class="go"><a href="tel:${p.phone}">${ICONS.phone}</a><a class="wa" href="https://wa.me/2${p.wa}">${ICONS.chat}</a></div></div>`;
const R={};
