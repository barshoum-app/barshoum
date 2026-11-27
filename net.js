// Barshoum - backend (Supabase free tier): members + shared data
const SB='https://sqxhttkblxkwvxckniev.supabase.co';
const KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNxeGh0dGtibHhrd3Z4Y2tuaWV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MzQ3MDcsImV4cCI6MjExMTMxMDcwN30.mdCY56cK6M_eD9OGzvT7lCJOQj5jFrTyVR5M92DnBUw';
let S=JSON.parse(localStorage.getItem('bsess')||'null');
let MEMBERS=null;
const saveS=()=>{S?localStorage.setItem('bsess',JSON.stringify(S)):localStorage.removeItem('bsess')};
async function api(path,o={}){
 const h={apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+((S&&S.at)||KEY),...(o.h||{})};
 const r=await fetch(SB+path,{method:o.m||'GET',headers:h,body:o.b?JSON.stringify(o.b):undefined});
 const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}
 if(!r.ok)throw new Error((j&&(j.msg||j.error_description||j.message))||('خطأ '+r.status));
 return j}
const toEmail=v=>{v=v.trim();if(v.includes('@'))return v.toLowerCase();const d=v.replace(/\D/g,'');return d?d+'@barshoum.app':''};
function setSess(j){S={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000-60000,uid:j.user.id,name:(j.user.user_metadata||{}).name||'',admin:false};saveS()}
async function loadProfile(){if(!S)return;try{const p=await api('/rest/v1/profiles?id=eq.'+S.uid+'&select=name,is_admin');if(p[0]){S.name=p[0].name||S.name;S.admin=!!p[0].is_admin;saveS()}}catch(e){}admin=!!(S&&S.admin)}
async function refreshS(){if(!S)return;if(Date.now()<S.exp)return;try{const j=await api('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:S.rt}});const n=S.name,a=S.admin;setSess(j);S.name=n;S.admin=a;saveS()}catch(e){S=null;saveS();admin=false}}
async function pull(){try{const r=await api('/rest/v1/app_data?key=eq.main&select=value');if(r[0]&&r[0].value){const v=r[0].value;['cats','provs','proj','ticker','events','mig8'].forEach(k=>{if(v[k])D[k]=v[k]});ensureCats();localStorage.setItem('barshoum2',JSON.stringify(D));return true}}catch(e){}return false}
async function push(){if(!S||!S.admin)return;try{await refreshS();await api('/rest/v1/app_data',{m:'POST',h:{Prefer:'resolution=merge-duplicates'},b:{key:'main',value:{cats:D.cats,provs:D.provs,proj:D.proj,ticker:D.ticker,events:D.events,mig8:1},updated_at:new Date().toISOString()}})}catch(e){alert('تعذر رفع التعديل للسيرفر: '+e.message)}}
const _save=save;save=()=>{_save();push()};
async function doAuth(mode){
 const ident=$('#a_id').value,pw=$('#a_pw').value,em=toEmail(ident);
 if(!em)return alert('اكتب رقم الموبايل أو الإيميل');
 if(pw.length<6)return alert('كلمة السر لازم 6 حروف أو أرقام على الأقل');
 try{let j;
  if(mode=='up'){const name=$('#a_nm').value.trim();if(!name)return alert('اكتب اسمك');
   const meta={name};if(ident.includes('@'))meta.real_email=em;else meta.phone=ident.replace(/\D/g,'');
   j=await api('/auth/v1/signup',{m:'POST',b:{email:em,password:pw,data:meta}});
   if(!j.access_token)return alert('تم إنشاء الحساب. سجّل دخول دلوقتي.');
   setSess(j);S.name=name}
  else{j=await api('/auth/v1/token?grant_type=password',{m:'POST',b:{email:em,password:pw}});setSess(j)}
  await loadProfile();await pull();location.hash='home';render()
 }catch(e){alert(e.message=='Invalid login credentials'?'البيانات غلط':e.message=='User already registered'?'الحساب ده متسجل قبل كده، سجّل دخول':e.message)}}
function doOut(){S=null;saveS();admin=false;sessionStorage.removeItem('adm');location.hash='home';render()}
function authForm(mode){const up=mode=='up';return `<div class="phone"><div class="sb"></div><div class="top"><div class="hi"><small>أهل برشوم</small><b>حسابي</b></div></div><div class="scroll"><div class="tab" style="margin-top:0"><a class="${up?'on':''}" href="#account/up">حساب جديد</a><a class="${up?'':'on'}" href="#account/in">دخول</a></div><a href="#adminlogin" class="btn" style="margin:6px 18px 12px;height:54px;background:linear-gradient(135deg,#FBE3A6,#C98A22);color:#2A1A00">${ICONS.lock} دخول المدير</a><div class="card" style="margin:6px 18px;padding:22px 18px"><div class="fm" style="padding:0">${up?'<input id="a_nm" placeholder="الاسم">':''}<input id="a_id" placeholder="رقم الموبايل أو الإيميل" inputmode="email" style="direction:ltr;text-align:right"><input id="a_pw" type="password" placeholder="كلمة السر" style="direction:ltr;text-align:right"></div></div><button class="btn pri" onclick="doAuth('${up?'up':'in'}')">${up?'سجّل':'دخول'}</button></div>${NAV('account')}</div>`}
function memberHome(){return `<div class="phone"><div class="sb"></div><div class="top"><div class="hi"><small>عضو في برشوم</small><b>${S.name||'حسابي'}</b></div></div><div class="scroll"><div class="card" style="margin:6px 18px;padding:22px 18px;text-align:center"><div style="width:64px;height:64px;margin:0 auto 12px;border-radius:20px;background:#10302A;color:var(--gr);display:flex;align-items:center;justify-content:center">${ICONS.user}</div><div style="font:900 18px Cairo">${S.name||''}</div><div style="font:500 13px/1.8 Tajawal;color:var(--mu);margin-top:6px">نورت برشوم</div></div><a href="javascript:doOut()" class="btn" style="margin:12px 18px;background:#33181B;color:#F87171">${ICONS.logout} خروج</a></div>${NAV('account')}</div>`}
R.members=()=>{if(!admin){location.hash='account';return ''}
 if(MEMBERS===null){api('/rest/v1/profiles?select=name,phone,email,created_at&order=created_at.desc').then(m=>{MEMBERS=m;render()}).catch(e=>{MEMBERS=[];alert(e.message);render()});return `<div class="phone">${HD('الأعضاء')}<div class="empty">جاري التحميل...</div></div>`}
 const m=MEMBERS;MEMBERS=null;
 return `<div class="phone">${HD('الأعضاء ('+m.length+')')}<div class="scroll">${m.map(x=>`<div class="card pv" style="margin-bottom:10px"><div class="t">${ICONS.user}</div><div><div class="nm">${x.name||'-'}</div><div class="s" style="direction:ltr;text-align:right">${x.phone||x.email||''}</div><div class="tm">${(x.created_at||'').slice(0,10)}</div></div></div>`).join('')||'<div class="empty">لا يوجد أعضاء</div>'}</div></div>`};

R.adminlogin=()=>`<div class="phone">${HD('دخول المدير')}<div class="scroll"><div class="card" style="margin:6px 18px;padding:22px 18px;text-align:center"><div style="width:64px;height:64px;margin:0 auto 12px;border-radius:20px;background:#10302A;color:var(--gr);display:flex;align-items:center;justify-content:center">${ICONS.lock}</div><div style="font:500 13px/1.8 Tajawal;color:var(--mu);margin-bottom:12px">ادخل بحساب المدير لإضافة وتعديل كل حاجة في التطبيق.</div><div class="fm" style="padding:0"><input id="a_id" value="mrbasem2781989@gmail.com" style="direction:ltr;text-align:right"><input id="a_pw" type="password" placeholder="كلمة سر المدير" style="direction:ltr;text-align:right"></div></div><button class="btn pri" onclick="doAdmin()">دخول</button></div>${NAV('account')}</div>`;
async function doAdmin(){const em=toEmail($('#a_id').value),pw=$('#a_pw').value;if(!em||!pw)return alert('اكتب الإيميل وكلمة السر');
 try{const j=await api('/auth/v1/token?grant_type=password',{m:'POST',b:{email:em,password:pw}});setSess(j);await loadProfile();
  if(!S.admin){S=null;saveS();admin=false;return alert('الحساب ده مش مدير')}
  await pull();location.hash='account';render()}catch(e){alert(e.message=='Invalid login credentials'?'الإيميل أو كلمة السر غلط':e.message)}}
