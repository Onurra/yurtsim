/* career.js — bölüm sistemi + çok yıllık akademik akış + yaz dönemi + kulüpler/CV + eve çıkma.
   extras.js'ten SONRA yüklenir (randomEvents/ACHIEVEMENTS'ı genişletir; extras'taki
   ensureExtState/onNewDay/getAppBadge buradaki fonksiyonları typeof-korumalı çağırır).

   Akademik akış (gerçekçi kurallar):
   - GANO birikimlidir: state.transcript (kod → son deneme) + bu yılın notlu dersleri.
   - FF kalan ders ertesi yıl aynı dönemde "(alttan)" olarak tekrar gelir; yeni not eskisinin yerine geçer.
   - Bahar bitince (gün 300) finalizeYear → karne → yaz dönemi (Temmuz–Ağustos oynanabilir).
   - Son yıl: FF yok + GANO ≥ 2.00 + (mühendislikte) 2 staj → mezuniyet. Değilse uzatma yılı.
   - İlişik kesme: 2. yıldan sonra GANO < 1.00 ya da 10+ açık FF; azami süre = program + 2 yıl. */

const YURT_RENT=1500;      // KYK kirası (state.js'teki başlangıç rentDue ile aynı)
const UTILITY_FEE=600;     // evde aylık aidat + fatura
const INTERN_PAY=5000;     // Tıp 6. sınıf intörn maaşı (ayın 1'i)
const SUMMER_FEE=2000;     // yaz okulu ders başı ücret
const SEASONAL_PAY=15000;  // sezonluk otel işi (30 gün)
const STAJ_DAYS=20;        // bir staj = 20 iş günü
// Kız seçilip geri erkeğe dönülürse erkek date listesi geri yüklenebilsin diye (state.js'te tek kopya var).
const DATES_ERKEK_DEFAULT=JSON.parse(JSON.stringify(state.dates));

function ensureCareerState(){
if(!state.dept||!DEPTS[state.dept])state.dept=state.gender==='kız'?'huk':'blg';
if(!state.transcript)state.transcript={};
if(!state.cv)state.cv={staj:0,club:0,board:0,work:0,comp:0};
if(!state.clubs)state.clubs=[];
if(!state.housing)state.housing='yurt';
if(state.home===undefined)state.home=null;
if(!state.summerCourses)state.summerCourses=[];
if(state.staj===undefined)state.staj=null;
}

// ── Bölüm yardımcıları ─────────────────────────────────────────
function getDeptId(){return(state.dept&&DEPTS[state.dept])?state.dept:(state.gender==='kız'?'huk':'blg')}
function getDept(){return DEPTS[getDeptId()]}
function yearLabel(){const y=state.year||1,D=getDept();if(y>D.years)return y+'. sınıf (uzatma)';if(D.id==='tip'&&y===6)return'6. sınıf (intörn)';return y+'. sınıf'}
function applyDeptProfile(){
const id=getDeptId(),y=state.year||1;
state.guzCourses=buildSemesterCourses(id,y,'guz');
state.baharCourses=buildSemesterCourses(id,y,'bahar');
state.courses=state.semester==='bahar'?state.baharCourses:state.guzCourses;
}
function selectDept(id){if(!DEPTS[id]||!deptOptionsFor(state.gender).includes(id))return;state.dept=id;applyDeptProfile();if(typeof renderCharStep==='function')renderCharStep()}

// ── Konaklama + ulaşım ─────────────────────────────────────────
const ROUTES={
'avcilar|İTÜ Ayazağa':{mins:90,led:'34 — METROBÜS · BEYLİKDÜZÜ ↔ ZİNCİRLİKUYU',path:'Metrobüs → Mecidiyeköy → M2 → Ayazağa',from:'Avcılar',to:'Ayazağa'},
'avcilar|Çapa':{mins:70,led:'34 — METROBÜS · BEYLİKDÜZÜ ↔ ZİNCİRLİKUYU',path:'Metrobüs → Cevizlibağ → T1 → Çapa',from:'Avcılar',to:'Çapa'},
'avcilar|Beşiktaş':{mins:100,led:'34 — METROBÜS · BEYLİKDÜZÜ ↔ ZİNCİRLİKUYU',path:'Metrobüs → Zincirlikuyu → otobüs → Beşiktaş',from:'Avcılar',to:'Beşiktaş'},
'cevizlibag|Beşiktaş':{mins:90,led:'M1A — ATATÜRK HAVALİMANI ↔ YENİKAPI',path:'M1A → Yenikapı → Marmaray → Beşiktaş',from:'Cevizlibağ',to:'Beşiktaş'},
'cevizlibag|Çapa':{mins:25,led:'T1 — KABATAŞ ↔ BAĞCILAR',path:'T1 tramvay → Çapa-Şehremini',from:'Cevizlibağ',to:'Çapa'},
'cevizlibag|İTÜ Maçka':{mins:60,led:'T1 — KABATAŞ ↔ BAĞCILAR',path:'T1 → Kabataş → F1 füniküler → Taksim → Maçka',from:'Cevizlibağ',to:'Maçka'}
};
const NEAR_AREA={blg:'Maslak',tip:'Fatih',huk:'Beşiktaş',end:'Nişantaşı'};
function isAtHome(){const l=state.location||'';return /yur[td]/i.test(l)||/^Ev ·/.test(l)}
function isAtEv(){return /^Ev ·/.test(state.location||'')}
function getHomeName(){if(state.housing==='ev'&&state.home)return'Ev · '+state.home.area;return state.gender==='kız'?'Cevizlibağ yurdu':'Avcılar yurdu'}
function getHomeShort(){if(state.housing==='ev'&&state.home)return'Ev · '+state.home.area;return state.gender==='kız'?'Cevizlibağ KYK':'Avcılar KYK'}
function getRoute(){
const D=getDept();
if(state.housing==='ev'&&state.home){const h=state.home;return{mins:h.commute,led:'İETT — OTOBÜS + METRO',path:h.area+' → '+D.campusShort,from:h.area,to:D.campusShort}}
const yurt=state.gender==='kız'?'cevizlibag':'avcilar';
return ROUTES[yurt+'|'+D.campus]||ROUTES['avcilar|İTÜ Ayazağa'];
}
function homeOptions(){return[
{id:'studyo',area:NEAR_AREA[getDeptId()]||'Kampüs yakını',name:'Stüdyo daire · '+(NEAR_AREA[getDeptId()]||'kampüs yakını'),rent:7000,commute:20,roommate:false,mood:6,desc:'Tek başına · kampüse 20 dk · pahalı ama özgür'},
{id:'kadikoy',area:'Kadıköy',name:'2+1 ev · Kadıköy (ev arkadaşıyla)',rent:4500,commute:60,roommate:true,mood:4,desc:'Sosyal semt · kampüse 1 saat · kira yarı yarıya'},
{id:'esenyurt',area:'Esenyurt',name:'2+1 ev · Esenyurt (ev arkadaşıyla)',rent:3000,commute:105,roommate:true,mood:1,desc:'En ucuzu · kampüse 1 sa 45 dk'}
]}
function moveToHome(id){
if((state.year||1)<3){msg('🏠 Eve çıkmak 3. sınıftan itibaren mümkün');return}
if(state.semester==='yaz'){msg('🏠 Taşınmayı dönem içinde yap');return}
const o=homeOptions().find(x=>x.id===id);if(!o)return;
if(state.housing==='ev'&&state.home&&state.home.id===id){msg('Zaten burada oturuyorsun');return}
if(state.money<o.rent){msg('Depozito için '+fmt(o.rent)+'₺ lazım');return}
const wasHome=isAtHome();
state.money-=o.rent;
state.housing='ev';state.home={id:o.id,area:o.area,name:o.name,rent:o.rent,commute:o.commute,roommate:o.roommate,mood:o.mood};
state.rentDue=o.rent+UTILITY_FEE;state.rentPaid=true;state.daysUntilRent=30;state.rentOverdueDays=0;
if(wasHome)state.location=getHomeName();
state.mood=clamp(state.mood+10);
advance(240);
pushNotif('money','🏡 '+o.name+' · aylık '+fmt(state.rentDue)+'₺ (kira + fatura)');
msg('🏡 Taşındın! Depozito -'+fmt(o.rent)+'₺ · ilk ay ödendi · moral +10');
render();
}
function moveToYurt(){
if(state.housing!=='ev')return;
const wasHome=isAtHome();
state.housing='yurt';state.home=null;state.rentDue=YURT_RENT;state.rentPaid=true;state.daysUntilRent=30;state.rentOverdueDays=0;
if(wasHome)state.location=getHomeName();
advance(180);msg('🏢 Yurda geri döndün · KYK kirası '+fmt(YURT_RENT)+'₺');render();
}
function eatHome(meal){
const conf=meal==='breakfast'?{name:'Evde kahvaltı',cost:60,fill:30,mood:5,mins:20}:{name:'Evde yemek yaptın',cost:120,fill:50,mood:7,mins:45};
if(!isAtEv()){msg('🏡 Evde olman gerek');return}
if(state.money<conf.cost){msg('Param yetmedi ('+conf.cost+'₺)');return}
state.money-=conf.cost;state.hunger=clamp(state.hunger+conf.fill);state.mood=clamp(state.mood+conf.mood);advance(conf.mins);
msg('🍳 '+conf.name+' · -'+conf.cost+'₺ · tokluk +'+conf.fill);render();
}

// ── Transkript, yıl sonu, alttan, mezuniyet ────────────────────
function baseCourseName(c){return(c.name||'').replace(/ \((alttan|yaz okulu)\)$/,'')}
function getOutstandingFails(){return Object.values(state.transcript||{}).filter(r=>r.grade==='FF')}
function getImprovableCourses(){return Object.values(state.transcript||{}).filter(r=>r.type!=='lab'&&(r.grade==='DD'||r.grade==='DC')).sort((a,b)=>noteValues[a.grade]-noteValues[b.grade])}
function stajCount(){return(state.cv&&state.cv.staj)||0}
function stajOk(){return stajCount()>=getDept().stajNeed}
function finalizeYear(){
ensureCareerState();
const y=state.year||1;const rows=[];
[['guz',state.guzCourses||[]],['bahar',state.baharCourses||[]]].forEach(([sem,list])=>{
list.forEach(c=>{
if(c.finalized)return;
const g=c.type==='lab'?getLabFinalGrade(c):getCourseFinalGrade(c,sem);
if(!g)return;
const pts=c.type==='lab'?null:(g==='FF'?0:coursePoints(c,sem));
const rec={code:c.code,name:baseCourseName(c),credits:c.credits||3,type:c.type,kind:c.kind||null,parentCode:c.parentCode||null,sem:sem,year:y,grade:g,points:pts,retake:!!c.retake};
state.transcript[c.code]=rec;rows.push(rec);c.finalized=true;
});
});
(state.clubs||[]).forEach(m=>{m.semesters=(m.semesters||0)+2;if(!m.board&&(m.meetings||0)>=8){m.board=true;addCv('board',8);pushNotif('social','🏅 '+clubName(m.id)+' yönetim kuruluna seçildin · CV +8')}});
recalculateGANO();
state.lastYearResult={year:y,rows:rows,pass:rows.filter(r=>r.grade!=='FF').length,fail:rows.filter(r=>r.grade==='FF').length};
state.yearEval=evaluateYearEnd();
return state.lastYearResult;
}
function evaluateYearEnd(){
const D=getDept(),y=state.year||1,fails=getOutstandingFails().length,g=state.gano||0;
if(y>=2&&state.gano!==null&&state.gano!==undefined&&g<1.0)return{status:'dismissed',reason:'gano'};
if(fails>=10)return{status:'dismissed',reason:'alttan'};
if(y>=D.years){
const lowGano=g<2.0,stajMissing=!stajOk();
if(fails===0&&!lowGano&&!stajMissing)return{status:'graduate'};
return{status:'uzatma',fails:fails,lowGano:lowGano,stajMissing:stajMissing,last:y>=D.years+2};
}
return{status:'next',probation:state.gano!==null&&state.gano!==undefined&&g<1.8,fails:fails};
}
function makeRetakeCourse(rec,list,sem){
const id=getDeptId();
const found=findCurriculumEntry(id,rec.code);
const e=found?found.entry:[rec.code,rec.name,rec.credits,rec.type==='lab'?(rec.kind==='intern'?{intern:true,days:['Cum']}:{lab:rec.parentCode||rec.code}):undefined];
const taken=[];list.forEach(c=>c.schedule.forEach(s=>taken.push(s)));
const c=makeCourse(id,e,sem,taken,list.filter(x=>x.type!=='lab').length);
c.name=baseCourseName(c)+' (alttan)';c.retake=true;
return c;
}
function advanceToNextYear(){
ensureCareerState();
const D=getDept();
finishSummer();
const ev=evaluateYearEnd();state.yearEval=ev;
if(ev.status==='dismissed'){triggerGameOver('dismissed');return}
if(ev.status==='graduate'){doGraduation();return}
const newYear=(state.year||1)+1;
if(newYear>D.years+2){triggerGameOver('maxduration');return}
state.year=newYear;
const id=getDeptId();
let guz=[],bahar=[];
if(newYear<=D.years){guz=buildSemesterCourses(id,newYear,'guz');bahar=buildSemesterCourses(id,newYear,'bahar')}
const retakes=getOutstandingFails();
const improve=(newYear>D.years&&(state.gano||0)<2.0)?getImprovableCourses():[];
const seen={};
[...retakes,...improve].forEach(r=>{if(seen[r.code])return;seen[r.code]=1;const sem=r.sem==='bahar'?'bahar':'guz';const list=sem==='bahar'?bahar:guz;list.push(makeRetakeCourse(r,list,sem))});
state.guzCourses=guz;state.baharCourses=bahar;
state.semester='guz';state.courses=state.guzCourses;
state.guzEnded=false;state.baharEnded=false;
state.dayOfMonth=20;state.dayName='Pzt';state.hour=8;state.minute=0;
state.location=getHomeName();
state.energy=70;state.hygiene=80;state.hunger=60;state.mood=70;
state.sick=null;state.illnessRisk=0;
state.nextAllowanceDay=45;state.daysUntilRent=10;state.rentPaid=false;state.rentOverdueDays=0;
state.eventCooldowns={};state.lastEventTime=0;state.firedCalendar={};
state.activeModal=null;state.lastYearResult=null;state.yearEval=null;state.summer=null;state.summerCourses=[];
(state.clubs||[]).forEach(m=>{m.lastMeetDay=null});
recalculateGANO();
rollWeather();
const nRet=retakes.length+improve.filter(r=>!retakes.some(x=>x.code===r.code)).length;
pushNotif('academic','🎓 '+yearLabel()+' başladı'+(nRet?' · '+nRet+' alttan ders':''));
if(newYear===3&&state.housing!=='ev'){const rm=state.gender==='kız'?'Sude':'Evren';pushNotif('social','🏠 '+rm+': "Bu yıl yurttan çıkıp ev tutalım mı?" · Kampüs → Konaklama')}
if(D.id==='tip'&&newYear===6)pushNotif('money','💉 İntörnlük başladı · her ayın 1\'i '+fmt(INTERN_PAY)+'₺ maaş');
msg('🎉 '+yearLabel()+' başladı'+(nRet?' · '+nRet+' dersi alttan alıyorsun':' · yeni dersler, yeni hocalar'));
render();
}

// ── CV ─────────────────────────────────────────────────────────
function addCv(kind,pts){if(!state.cv)state.cv={staj:0,club:0,board:0,work:0,comp:0};state.cv[kind]=(state.cv[kind]||0)+pts}
function cvScore(){
const cv=state.cv||{},g=state.gano||0;
const p={staj:Math.min(2,cv.staj||0)*15,club:Math.min(20,cv.club||0),board:Math.min(16,cv.board||0),work:Math.min(20,cv.work||0),comp:Math.min(20,cv.comp||0),gano:Math.max(0,Math.min(20,Math.round((g-2)*10)))};
p.total=p.staj+p.club+p.board+p.work+p.comp+p.gano;return p;
}
function cvBreakdownHtml(){
const p=cvScore();
const rows=[['🏢 Staj',p.staj,30],['🎭 Kulüp',p.club,20],['🏅 Yönetim kurulu',p.board,16],['💼 Bölüm işleri',p.work,20],['🏆 Yarışma/etkinlik',p.comp,20],['📈 GANO (2.00 üstü)',p.gano,20]];
return rows.map(([l,v,m])=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:10.5px;"><span style="color:${C.ts};">${l}</span><span style="font-weight:700;color:${C.tp};">${v}<span style="color:${C.tt};font-weight:500;">/${m}</span></span></div>`).join('');
}

// ── Mezuniyet ──────────────────────────────────────────────────
function doGraduation(){
const D=getDept(),cv=cvScore(),g=state.gano||0;
const degree=g>=3.5?'Yüksek Onur':g>=3.0?'Onur':'Mezun';
const career=D.careers.find(c=>cv.total>=c.min)||D.careers[D.careers.length-1];
state.graduation={year:state.year||D.years,degree:degree,gano:g,cv:cv.total,careerT:career.t,careerE:career.e,careerD:career.d};
state.gameOver='graduated';state.activeModal='graduation';
pushNotif('academic','🎓 Mezun oldun! '+D.name+' · GANO '+g.toFixed(2));
msg('🎓 Tebrikler, mezun oldun!');
render();
}
function modalGraduationHtml(){
const D=getDept(),G=state.graduation||{},cv=cvScore();
const best=(state.friends||[]).filter(f=>f.id!=='anne').sort((a,b)=>(b.affinity||0)-(a.affinity||0))[0];
const gf=getGf();
const degColor=G.degree==='Yüksek Onur'?'#B8860B':G.degree==='Onur'?'#27500A':'#3C3489';
const row=(l,v)=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-top:0.5px solid ${C.bt};font-size:11px;"><span style="color:${C.ts};">${l}</span><span style="font-weight:600;color:${C.tp};text-align:right;">${v}</span></div>`;
return `<div style="text-align:center;padding:18px 0 14px;background:linear-gradient(180deg,#FAEEDA 0%,var(--surface) 100%);margin:-2px -2px 14px;border-radius:6px 6px 0 0;border-bottom:0.5px solid ${C.bt};">
<div style="font-size:52px;line-height:1;margin-bottom:6px;">🎓</div>
<div style="font-size:20px;font-weight:700;color:${C.tp};margin-bottom:3px;">Kepler havaya!</div>
<div style="font-size:11px;color:${C.ts};">${state.playerName||''} ${state.playerLastName||''} · ${D.school}</div>
</div>
<div style="display:flex;gap:8px;margin-bottom:12px;">
<div style="flex:1;background:var(--surface);border:1px solid ${degColor};border-radius:8px;padding:10px;text-align:center;"><div style="font-size:9.5px;color:${C.ts};">Derece</div><div style="font-size:15px;font-weight:700;color:${degColor};">${G.degree||'Mezun'}</div></div>
<div style="flex:1;background:#EAF3DE;border:1px solid #1D9E75;border-radius:8px;padding:10px;text-align:center;"><div style="font-size:9.5px;color:${C.ts};">Genel GANO</div><div style="font-size:15px;font-weight:700;color:#27500A;">${(G.gano||0).toFixed(2)}</div></div>
<div style="flex:1;background:#EEEDFE;border:1px solid #3C3489;border-radius:8px;padding:10px;text-align:center;"><div style="font-size:9.5px;color:${C.ts};">CV puanı</div><div style="font-size:15px;font-weight:700;color:#3C3489;">${G.cv||cv.total}</div></div>
</div>
<div style="background:var(--surface);border:0.5px solid ${C.bt};border-radius:10px;padding:12px;margin-bottom:12px;">
<div style="font-size:10px;color:${C.ts};font-weight:600;margin-bottom:6px;">🧭 Mezuniyet sonrası</div>
<div style="display:flex;gap:10px;align-items:flex-start;"><div style="font-size:30px;line-height:1;">${G.careerE||'🎓'}</div><div style="flex:1;"><div style="font-size:12.5px;font-weight:700;color:${C.tp};line-height:1.3;">${G.careerT||''}</div><div style="font-size:10.5px;color:${C.ts};margin-top:3px;line-height:1.4;">${G.careerD||''}</div></div></div>
</div>
<div style="background:var(--surface);border:0.5px solid ${C.bt};border-radius:10px;padding:10px 12px;margin-bottom:12px;">
<div style="font-size:10px;color:${C.ts};font-weight:600;margin-bottom:2px;">📊 Üniversite hayatın</div>
${row('Okuduğun süre',(G.year||D.years)+' yıl'+((G.year||D.years)>D.years?' (uzatmalı)':''))}
${row('Cebinde kalan',fmt(state.money)+'₺')}
${row('En yakın arkadaşın',best?best.name+' ('+best.affinity+')':'—')}
${row('Sevgili',gf?gf.name+' ❤️':'Yok')}
${row('Kulüpler',(state.clubs||[]).map(m=>clubName(m.id)).join(', ')||'—')}
${row('Konaklama',state.housing==='ev'&&state.home?state.home.name:'KYK yurdu')}
</div>
<div style="background:var(--surface);border:0.5px solid ${C.bt};border-radius:10px;padding:10px 12px;margin-bottom:14px;"><div style="font-size:10px;color:${C.ts};font-weight:600;margin-bottom:2px;">📈 CV dökümü</div>${cvBreakdownHtml()}</div>
<button onclick="endGameNewGame()" style="width:100%;font-size:13px;padding:13px;background:#1F4A11;color:white;border:none;border-radius:8px;cursor:pointer;font-family:inherit;font-weight:700;">🆕 Yeni oyun başlat</button>`;
}
// Karne (modalYearEndHtml) için durum kutusu + butonlar
function yearEndStatusHtml(){
const ev=state.yearEval||evaluateYearEnd();
const fails=getOutstandingFails();
const box=(bg,bd,fg,html)=>`<div style="background:${bg};border:1px solid ${bd};border-radius:8px;padding:12px;margin-bottom:8px;font-size:11px;color:${fg};line-height:1.5;">${html}</div>`;
const btn=(onclick,bg,label)=>`<button onclick="${onclick}" style="width:100%;font-size:13px;padding:12px;background:${bg};color:white;border:none;border-radius:8px;margin-bottom:8px;cursor:pointer;font-family:inherit;font-weight:700;">${label}</button>`;
let h='';
if(ev.status==='graduate'){
h+=box('#EAF3DE','#1D9E75','#27500A','🎓 <b>Tüm mezuniyet şartlarını sağladın!</b><br>Dersler tamam · GANO ≥ 2.00'+(getDept().stajNeed?' · '+stajCount()+'/'+getDept().stajNeed+' staj':''));
h+=btn('doGraduation()','#1F4A11','🎓 Mezuniyet törenine katıl');
}else if(ev.status==='dismissed'){
h+=box('#FCEBEB','#C9333B','#791F1F',ev.reason==='gano'?'📉 <b>Genel not ortalaman 1.00\'ın altında.</b> Üniversite kaydını sildi.':'📉 <b>10 veya daha fazla açık FF dersin var.</b> Üniversite kaydını sildi.');
h+=btn("triggerGameOver('dismissed')",'#791F1F','Sonucu gör');
}else{
if(ev.status==='uzatma'){
const items=[];if(ev.fails)items.push(ev.fails+' FF ders');if(ev.lowGano)items.push('GANO 2.00 altı');if(ev.stajMissing)items.push('staj eksik ('+stajCount()+'/'+getDept().stajNeed+')');
h+=box('#FFF7E0','#B89540','#5C4A1A','⏳ <b>Mezuniyet için eksiklerin var:</b> '+items.join(' · ')+'.<br>Yazın yaz okulu'+(ev.stajMissing?' ve staj':'')+' ile kapatabilirsin; kapatamazsan <b>uzatma yılına</b> kalırsın.'+(ev.last?'<br>⚠️ Azami süreye geldin — bu yaz son şansın!':''));
}else{
if(fails.length)h+=box('#FFF7E0','#B89540','#5C4A1A','📚 <b>'+fails.length+' alttan dersin var:</b> '+fails.map(r=>r.code).join(', ')+'<br>Gelecek yıl aynı dönemde tekrar alacaksın — ya da yazın yaz okulunda kapat.');
if(ev.probation)h+=box('#FCEBEB','#C9333B','#791F1F','⚠️ <b>Akademik uyarı:</b> GANO 1.80 altında. 2. yıldan sonra 1.00 altına düşersen ilişiğin kesilir.');
}
h+=btn("state.activeModal='summer';render()",'#B36B00','☀️ Yaz dönemine geç');
}
return h;
}

// ── Yaz dönemi ─────────────────────────────────────────────────
function startSummer(){
state.semester='yaz';
state.summerCourses=[];state.courses=state.summerCourses;
state.summer={seasonal:false};
pushNotif('academic','☀️ Yaz dönemi başladı · staj, yaz okulu ya da tatil · Kampüs → Yaz planı');
}
function canStartStaj(){
const D=getDept(),y=state.year||1,st=state.staj;
if(y<2)return false;
if(st&&st.active)return false;
const inWindow=state.semester==='yaz'||y>D.years;
if(!inWindow)return false;
if(st&&st.done&&st.summerYear===y&&state.semester==='yaz')return false; // yazda bir staj
return true;
}
function startStaj(){
if(!canStartStaj()){msg((state.year||1)<2?'🏢 Staj 2. sınıftan itibaren':'Şu an staja başlayamazsın');return}
state.staj={active:true,days:0,need:STAJ_DAYS,done:false,lastDay:null,summerYear:state.year||1};
pushNotif('academic','🏢 Staj başladı · hafta içi 07:00–11:00 arası "Staja git" · '+STAJ_DAYS+' iş günü');
msg('🏢 Staja başladın · '+STAJ_DAYS+' iş günü · hafta içi sabah "Staja git"');render();
}
function stajDayAvailable(){const st=state.staj;return!!(st&&st.active&&isWeekdayNow()&&state.hour>=7&&state.hour<11&&st.lastDay!==state.dayOfMonth)}
function goStaj(){
const st=state.staj,D=getDept();
if(!st||!st.active){msg('Aktif stajın yok');return}
if(!isWeekdayNow()){msg('🏢 Staj hafta içi');return}
if(state.hour<7||state.hour>=11){msg('🏢 Staja 07:00–11:00 arası başlanır');return}
if(st.lastDay===state.dayOfMonth){msg('Bugünkü staj gününü tamamladın');return}
if(state.sick&&state.sick.severity>=3){msg('🤒 Çok hastasın, staja gidemezsin');return}
st.lastDay=state.dayOfMonth;
const mins=Math.max(240,(17-state.hour)*60-state.minute);
state.activeModal=null;
state.location='Staj · '+D.stajName.split(' (')[0];
state.energy=clamp(state.energy-Math.min(40,mins/12));state.mood=clamp(state.mood-3);state.academic=clamp(state.academic+1);
if(D.stajPay)state.money+=D.stajPay;
advance(mins);
st.days++;
if(st.days>=st.need){st.active=false;st.done=true;state.cv.staj=(state.cv.staj||0)+1;pushNotif('academic','🏢 Staj tamamlandı! '+D.stajName+' · CV +15');msg('🏢 Staj tamamlandı! ('+st.days+'/'+st.need+' gün) · CV +15')}
else msg('🏢 Staj günü '+st.days+'/'+st.need+(D.stajPay?' · +'+D.stajPay+'₺':'')+' · yarın da bekleriz');
render();
}
function summerSchoolOptions(){return getOutstandingFails().filter(r=>r.type!=='lab')}
function summerExamPending(){return(state.summerCourses||[]).some(c=>!c.yazFinalNote)}
function enrollSummerSchool(code){
if(state.semester!=='yaz'){msg('Yaz okulu sadece yaz döneminde');return}
if(state.dayOfMonth>308){msg('Yaz okulu kayıtları kapandı (5 Temmuz)');return}
const list=state.summerCourses;
if(list.length>=2){msg('Yaz okulunda en fazla 2 ders');return}
if(list.some(c=>c.code===code))return;
const rec=summerSchoolOptions().find(r=>r.code===code);if(!rec)return;
if(state.money<SUMMER_FEE){msg('Yaz okulu ücreti '+fmt(SUMMER_FEE)+'₺');return}
state.money-=SUMMER_FEE;
const i=list.length;
const sch=i===0?[{day:'Pzt',start:9,end:13,room:'Yaz-1'},{day:'Çar',start:9,end:13,room:'Yaz-1'}]:[{day:'Sal',start:9,end:13,room:'Yaz-2'},{day:'Per',start:9,end:13,room:'Yaz-2'}];
const c={code:rec.code,name:rec.name+' (yaz okulu)',type:'ders',absent:0,max:2,credits:rec.credits,bilgi:30,summer:true,
guzVize:null,guzFinal:null,baharVize:null,baharFinal:null,guzVizeNote:null,guzFinalNote:null,baharVizeNote:null,baharFinalNote:null,
yazVize:null,yazFinal:{month:7,day:29+i},yazVizeNote:null,yazFinalNote:null,summerSchedule:sch,schedule:state.dayOfMonth>=304?sch:[]};
list.push(c);state.courses=state.summerCourses;
pushNotif('academic','☀️ Yaz okulu: '+rec.code+' · dersler 1 Temmuz\'da · final '+c.yazFinal.day+' Temmuz');
msg('☀️ Yaz okuluna kaydoldun · '+rec.code+' · -'+fmt(SUMMER_FEE)+'₺');render();
}
function finishSummer(){
if(state.semester!=='yaz')return;
(state.summerCourses||[]).forEach(c=>{
const g=getCourseFinalGrade(c,'yaz');if(!g)return;
const old=state.transcript[c.code]||{};
state.transcript[c.code]=Object.assign({},old,{code:c.code,name:baseCourseName(c),credits:c.credits,type:'ders',grade:g,points:g==='FF'?0:noteValues[g],summer:true,sem:old.sem||'guz'});
if(g!=='FF')state._achSummerPass=true;
});
state.summerCourses=[];
recalculateGANO();
}
function summerBlockReason(){
if(state.semester!=='yaz')return'Yaz döneminde değilsin';
if(state.staj&&state.staj.active)return'Önce stajını bitir ('+state.staj.days+'/'+state.staj.need+')';
if(summerExamPending())return'Yaz okulu finalin var';
return null;
}
function doSeasonalJob(){
const why=summerBlockReason();if(why){msg(why);return}
if(state.dayOfMonth>335){msg('Sezonluk iş için çok geç (31 Temmuz\'a kadar başlanır)');return}
if(state.summer&&state.summer.seasonal){msg('Bu yaz zaten sezonluk çalıştın');return}
state.summer=state.summer||{};state.summer.seasonal=true;
state.money+=SEASONAL_PAY;state.activeModal=null;state.location='Bodrum · otel';
for(let i=0;i<30;i++){processDayTransition([]);if(state.semester!=='yaz'||state.gameOver)break}
if(state.semester==='yaz'&&!state.gameOver){state.location=getHomeName();state.energy=55;state.mood=clamp(state.mood+12);state.hygiene=70;state.hunger=65;state.hour=10;state.minute=0}
addCv('work',2);
msg('🏖️ Bodrum\'da 30 gün otelde çalıştın · +'+fmt(SEASONAL_PAY)+'₺ · moral +12');
render();
}
function goHometownSummer(){
const why=summerBlockReason();if(why){msg(why);return}
state.mood=clamp(state.mood+35);state.energy=100;state.hygiene=clamp(state.hygiene+20);state.hunger=clamp(state.hunger+30);
const anne=state.friends.find(f=>f.id==='anne');if(anne)anne.affinity=Math.min(100,anne.affinity+15);
msg('🏠 Yazın kalanını memlekette geçirdin · moral +35');
advanceToNextYear();
}
function endSummerNow(){const why=summerBlockReason();if(why){msg(why);return}advanceToNextYear()}

// ── Kulüpler ───────────────────────────────────────────────────
const CLUBS=[
{id:'tiyatro',name:'Tiyatro Kulübü',emoji:'🎭',day:'Sal',hour:17,mood:10,energy:-12,fee:150},
{id:'dagcilik',name:'Dağcılık Kulübü',emoji:'⛰️',day:'Per',hour:18,mood:12,energy:-10,fee:250},
{id:'fotograf',name:'Fotoğrafçılık Kulübü',emoji:'📸',day:'Çar',hour:17,mood:9,energy:-6,fee:100},
{id:'muzik',name:'Müzik Kulübü',emoji:'🎸',day:'Pzt',hour:18,mood:11,energy:-8,fee:100},
{id:'gonullu',name:'Gönüllülük Kulübü',emoji:'🤝',day:'Cum',hour:15,mood:8,energy:-10,fee:0,cv:2},
{id:'ieee',dept:'blg',name:'IEEE Öğrenci Kolu',emoji:'🤖',day:'Çar',hour:17,mood:6,energy:-8,fee:100,cv:2,academic:2},
{id:'turkmsic',dept:'tip',name:'TurkMSIC Tıp Öğrenci Birliği',emoji:'🩺',day:'Per',hour:17,mood:6,energy:-8,fee:100,cv:2,academic:2},
{id:'munazara',dept:'huk',name:'Münazara & Moot Court Kulübü',emoji:'⚖️',day:'Sal',hour:17,mood:7,energy:-10,fee:100,cv:2,academic:2},
{id:'iekulup',dept:'end',name:'Endüstri Mühendisliği Kulübü',emoji:'📊',day:'Pzt',hour:17,mood:6,energy:-8,fee:100,cv:2,academic:2}
];
const MAX_CLUBS=2;
function clubAvailable(){return CLUBS.filter(c=>!c.dept||c.dept===getDeptId())}
function clubName(id){const c=CLUBS.find(x=>x.id===id);return c?c.name:id}
function clubMember(id){return(state.clubs||[]).some(m=>m.id===id)}
function clubMeetingNow(c){return state.semester!=='yaz'&&state.dayName===c.day&&state.hour>=c.hour-1&&state.hour<=c.hour+1}
function joinClub(id){
const c=CLUBS.find(x=>x.id===id);if(!c)return;
if(clubMember(id))return;
if((state.clubs||[]).length>=MAX_CLUBS){msg('En fazla '+MAX_CLUBS+' kulübe üye olabilirsin');return}
if(state.money<c.fee){msg('Üyelik ücreti '+c.fee+'₺');return}
state.money-=c.fee;state.clubs.push({id:id,meetings:0,semesters:0,board:false,lastMeetDay:null});
state.mood=clamp(state.mood+4);
pushNotif('social',c.emoji+' '+c.name+'\'ne katıldın · toplantı '+dayFullNames[c.day]+' '+c.hour+':00');
msg(c.emoji+' '+c.name+' üyesi oldun'+(c.fee?' · -'+c.fee+'₺':''));render();
}
function leaveClub(id){
if(!clubMember(id))return;
if(!confirm(clubName(id)+' üyeliğinden ayrılmak istediğine emin misin?'))return;
state.clubs=state.clubs.filter(m=>m.id!==id);msg(clubName(id)+' üyeliğinden ayrıldın');render();
}
function attendClub(id){
const c=CLUBS.find(x=>x.id===id);const m=(state.clubs||[]).find(x=>x.id===id);if(!c||!m)return;
if(state.semester==='yaz'){msg('Kulüpler yazın tatilde');return}
if(state.dayName!==c.day){msg(c.name+' toplantısı '+dayFullNames[c.day]+' '+c.hour+':00');return}
if(state.hour<c.hour-1||state.hour>c.hour+1){msg('Toplantı '+c.hour+':00\'da');return}
if(!/Kampüs|Kütüphane/i.test(state.location)){msg('🎓 Önce kampüse git');return}
if(m.lastMeetDay===state.dayOfMonth){msg('Bugünkü toplantıya katıldın');return}
m.lastMeetDay=state.dayOfMonth;m.meetings=(m.meetings||0)+1;
state.mood=clamp(state.mood+c.mood);state.energy=clamp(state.energy+c.energy);if(c.academic)state.academic=clamp(state.academic+c.academic);
addCv('club',c.cv||1);
state.activeModal=null;state.location='Kampüs';advance(120);
msg(c.emoji+' '+c.name+' toplantısı · moral +'+c.mood+' · CV +'+(c.cv||1)+(m.meetings===8&&!m.board?' · yıl sonu yönetim kurulu adayısın!':''));
render();
}

// ── Kampüs & Kariyer modalı ────────────────────────────────────
function statTile(l,v){return`<div style="background:var(--bg-app);border-radius:8px;padding:7px 4px;text-align:center;"><div style="font-size:15px;font-weight:700;color:${C.tp};line-height:1.1;">${v}</div><div style="font-size:9.5px;color:${C.ts};margin-top:2px;">${l}</div></div>`}
function cardHtml(title,sub,body,accent){return`<div style="background:var(--surface);border:0.5px solid ${accent||C.bt};border-radius:10px;padding:11px 12px;margin-bottom:10px;"><div style="font-size:12px;font-weight:700;color:${C.tp};">${title}</div>${sub?`<div style="font-size:10px;color:${C.ts};margin-top:2px;line-height:1.4;">${sub}</div>`:''}${body?`<div style="margin-top:8px;">${body}</div>`:''}</div>`}
function smallBtn(onclick,label,bg,disabled){return`<button onclick="${onclick}" style="font-size:10.5px;padding:6px 11px;background:${bg||'#1F4A11'};color:white;border:none;border-radius:7px;font-weight:700;cursor:pointer;font-family:inherit;flex-shrink:0;${disabled?'opacity:0.45;':''}">${label}</button>`}
function stajCardHtml(){
const D=getDept(),st=state.staj,need=D.stajNeed,have=stajCount();
const sub=(need?'Mezuniyet şartı: '+have+'/'+need+' staj':'İsteğe bağlı · CV +15')+' · '+(D.stajPay?'günlük '+D.stajPay+'₺':'ücretsiz')+' · '+STAJ_DAYS+' iş günü';
let body='';
if(st&&st.active){const ok=stajDayAvailable();const pct=Math.round(st.days/st.need*100);
body=`<div style="height:6px;background:var(--bg3);border-radius:3px;overflow:hidden;margin-bottom:7px;"><div style="height:100%;width:${pct}%;background:#1D9E75;"></div></div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span style="font-size:10.5px;color:${C.ts};">${st.days}/${st.need} gün · hafta içi 07–11 arası</span>${smallBtn('goStaj()',ok?'🏢 Staja git':'⏰ Saati değil','#1D9E75',!ok)}</div>`}
else if(canStartStaj())body=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span style="font-size:10.5px;color:${C.ts};">${D.stajName}</span>${smallBtn('startStaj()','Staja başla','#1D9E75')}</div>`;
else if((state.year||1)<2)body=`<span style="font-size:10.5px;color:${C.ts};">Staj 2. sınıftan sonra (yaz döneminde) yapılır.</span>`;
else if(st&&st.done&&st.summerYear===(state.year||1))body=`<span style="font-size:10.5px;color:#27500A;font-weight:600;">✓ Bu yazki stajını tamamladın</span>`;
else body=`<span style="font-size:10.5px;color:${C.ts};">Staj yaz döneminde (ya da uzatma yılında) başlar.</span>`;
return cardHtml('🏢 Staj · '+D.stajName,sub,body);
}
function clubsCardHtml(){
const mine=state.clubs||[];
let body='';
clubAvailable().forEach(c=>{
const m=mine.find(x=>x.id===c.id);const now=m&&clubMeetingNow(c)&&m.lastMeetDay!==state.dayOfMonth;
body+=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-top:0.5px solid ${C.bt};">
<div style="flex:1;min-width:0;"><div style="font-size:11.5px;font-weight:600;color:${C.tp};">${c.emoji} ${c.name}${c.dept?' <span style="font-size:8.5px;padding:1px 5px;border-radius:3px;background:#EEEDFE;color:#3C3489;font-weight:700;">bölüm</span>':''}</div>
<div style="font-size:9.5px;color:${C.ts};">${dayFullNames[c.day]} ${c.hour}:00 · moral +${c.mood} · CV +${c.cv||1}/toplantı${m?' · '+m.meetings+' toplantı'+(m.board?' · 🏅 yönetim':''):(c.fee?' · '+c.fee+'₺':' · ücretsiz')}</div></div>
${m?(now?smallBtn(`attendClub('${c.id}')`,'Toplantıya git','#1D9E75'):smallBtn(`leaveClub('${c.id}')`,'Ayrıl','#888780')):smallBtn(`joinClub('${c.id}')`,'Katıl','#3C3489',mine.length>=MAX_CLUBS||state.money<c.fee)}
</div>`});
return cardHtml('🎭 Kulüpler','En fazla '+MAX_CLUBS+' kulüp · toplantı saatinde kampüsteysen katılırsın · 8+ toplantı = yıl sonu yönetim kurulu (CV +8)',body);
}
function housingCardHtml(){
const y=state.year||1;let body='';
if(state.housing==='ev'&&state.home){
body=`<div style="font-size:11px;color:${C.tp};font-weight:600;">🏡 ${state.home.name}</div><div style="font-size:10px;color:${C.ts};margin:2px 0 8px;">Aylık ${fmt(state.rentDue)}₺ (kira + ${UTILITY_FEE}₺ fatura) · kampüse ${fmtDuration(state.home.commute)}</div>`;
body+=`<div style="display:flex;justify-content:flex-end;">${smallBtn('moveToYurt()','Yurda geri dön','#888780')}</div>`;
}else{
body=`<div style="font-size:10.5px;color:${C.ts};margin-bottom:6px;">Şu an: ${getHomeShort()} · aylık ${fmt(YURT_RENT)}₺ · bedava yemekhane</div>`;
if(y<3)body+=`<div style="font-size:10.5px;color:${C.ts};">🔒 Eve çıkmak 3. sınıftan itibaren mümkün.</div>`;
else homeOptions().forEach(o=>{body+=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-top:0.5px solid ${C.bt};"><div style="flex:1;min-width:0;"><div style="font-size:11.5px;font-weight:600;color:${C.tp};">${o.name}</div><div style="font-size:9.5px;color:${C.ts};">${o.desc} · ${fmt(o.rent+UTILITY_FEE)}₺/ay · depozito ${fmt(o.rent)}₺</div></div>${smallBtn(`moveToHome('${o.id}')`,'Taşın','#3C3489',state.money<o.rent||state.semester==='yaz')}</div>`});
}
return cardHtml('🏠 Konaklama',state.housing==='ev'?'Evde yemekhane yok — evde yemek yaparsın. Kira artabilir, ev arkadaşı olayları olur.':'3. sınıftan sonra arkadaşınla ev tutabilirsin: daha pahalı ama özgür.',body);
}
function gradRequirementsHtml(){
const D=getDept(),fails=getOutstandingFails().length,g=state.gano||0,y=state.year||1;
const ok=v=>v?'<span style="color:#27500A;font-weight:700;">✓</span>':'<span style="color:#791F1F;font-weight:700;">✗</span>';
const rows=[[ok(fails===0),'Açık FF ders yok',fails?fails+' alttan':'tamam'],[ok(g>=2.0),'Genel GANO ≥ 2.00',state.gano!==null&&state.gano!==undefined?g.toFixed(2):'—']];
if(D.stajNeed)rows.push([ok(stajOk()),'Zorunlu staj',stajCount()+'/'+D.stajNeed]);
const left=Math.max(0,D.years-y);
return cardHtml('🎓 Mezuniyet şartları',left>0?'Programın bitmesine '+left+' yıl var (son sınıf: '+D.years+')':(y>D.years?'Uzatmadasın · azami süre '+(D.years+2)+'. yıl':'Son sınıftasın!'),
rows.map(r=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:3px 0;font-size:10.5px;"><span>${r[0]} <span style="color:${C.tp};">${r[1]}</span></span><span style="color:${C.ts};">${r[2]}</span></div>`).join(''));
}
function modalKampusHtml(){
ensureCareerState();
const D=getDept(),cv=cvScore(),fails=getOutstandingFails();
let h=`<div style="background:var(--surface);border:0.5px solid ${C.bt};border-radius:10px;padding:12px;margin-bottom:10px;">
<div style="display:flex;align-items:center;gap:10px;"><div style="width:42px;height:42px;border-radius:12px;background:${D.color};color:white;font-size:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${D.emoji}</div>
<div style="flex:1;min-width:0;"><div style="font-size:12.5px;font-weight:700;color:${C.tp};">${D.school}</div><div style="font-size:10.5px;color:${C.ts};">${yearLabel()} · ${D.years} yıllık program · ${D.campus}</div></div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px;">${statTile('Genel GANO',state.gano!==null&&state.gano!==undefined?state.gano.toFixed(2):'—')}${statTile('Alttan ders',fails.length)}${statTile('CV puanı',cv.total)}</div></div>`;
if(state.semester==='yaz')h+=`<button onclick="openModal('summer')" style="width:100%;font-size:12.5px;padding:11px;background:#B36B00;color:white;border:none;border-radius:10px;margin-bottom:10px;cursor:pointer;font-family:inherit;font-weight:700;">☀️ Yaz planı · staj / yaz okulu / tatil</button>`;
h+=gradRequirementsHtml();
if(fails.length)h+=cardHtml('📚 Alttan dersler','Gelecek yıl aynı dönemde tekrar gelir · yeni not eskisinin yerine geçer',fails.map(r=>`<div style="display:flex;justify-content:space-between;font-size:10.5px;padding:3px 0;border-top:0.5px solid ${C.bt};"><span style="color:${C.tp};">${r.code} · ${r.name}</span><span style="color:#791F1F;font-weight:700;">FF</span></div>`).join(''),'#C9333B');
if(D.stajNeed||state.semester==='yaz'||(state.staj&&state.staj.active))h+=stajCardHtml();
h+=clubsCardHtml();
h+=cardHtml('📈 CV puanı · '+cv.total,'Mezuniyette iş/ihtisas sonucunu belirler',cvBreakdownHtml());
h+=housingCardHtml();
return h;
}
function modalSummerHtml(){
ensureCareerState();
if(state.semester!=='yaz')return`<div style="padding:30px 10px;text-align:center;font-size:12px;color:${C.ts};">☀️ Yaz dönemi bahar finallerinden sonra başlar.</div>`;
const ev=state.yearEval||evaluateYearEnd();
const cal=getCalDate(state.dayOfMonth);
let h=`<div style="text-align:center;padding:10px 0 12px;background:linear-gradient(180deg,#FFF1D6 0%,var(--surface) 100%);margin:-2px -2px 12px;border-radius:6px 6px 0 0;border-bottom:0.5px solid ${C.bt};"><div style="font-size:30px;line-height:1;">☀️</div><div style="font-size:15px;font-weight:700;color:${C.tp};margin-top:4px;">Yaz Dönemi</div><div style="font-size:10.5px;color:${C.ts};">Bugün ${cal.day} ${cal.monthName} · Ağustos bitince yeni akademik yıl başlar</div></div>`;
if(ev.status==='uzatma'){const items=[];if(ev.fails)items.push(ev.fails+' FF');if(ev.lowGano)items.push('GANO < 2.00');if(ev.stajMissing)items.push('staj '+stajCount()+'/'+getDept().stajNeed);h+=`<div style="background:#FFF7E0;border:1px solid #B89540;border-radius:8px;padding:10px 12px;margin-bottom:10px;font-size:10.5px;color:#5C4A1A;line-height:1.45;">⏳ Mezuniyete eksik: <b>${items.join(' · ')}</b>. Yaz bitince hepsi tamamsa mezun olursun, değilse uzatma yılı başlar.</div>`}
h+=stajCardHtml();
// Yaz okulu
const opts=summerSchoolOptions(),enrolled=state.summerCourses||[],open=state.dayOfMonth<=308;
let sb='';
enrolled.forEach(c=>{const n=c.yazFinalNote;sb+=`<div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;padding:5px 0;border-top:0.5px solid ${C.bt};"><span style="color:${C.tp};font-weight:600;">${c.code} · ${baseCourseName(c)}</span><span style="color:${n?(n==='FF'?'#791F1F':'#27500A'):C.ts};font-weight:700;">${n||('final '+fmtExamDate(c.yazFinal))}</span></div>`});
if(open)opts.filter(r=>!enrolled.some(c=>c.code===r.code)).forEach(r=>{sb+=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:5px 0;border-top:0.5px solid ${C.bt};"><span style="font-size:10.5px;color:${C.tp};flex:1;min-width:0;">${r.code} · ${r.name} <span style="color:#791F1F;font-weight:700;">FF</span></span>${smallBtn(`enrollSummerSchool('${r.code}')`,'Kaydol','#185FA5',enrolled.length>=2||state.money<SUMMER_FEE)}</div>`});
if(!opts.length&&!enrolled.length)sb=`<span style="font-size:10.5px;color:#27500A;font-weight:600;">Alttan dersin yok 🎉</span>`;
else if(!open&&!enrolled.length)sb=`<span style="font-size:10.5px;color:${C.ts};">Kayıtlar kapandı (5 Temmuz).</span>`;
h+=cardHtml('📚 Yaz okulu','Alttan dersi yazın kapat · ders başı '+fmt(SUMMER_FEE)+'₺ · en fazla 2 · dersler Temmuz\'da, haftada 2 gün',sb);
// Sezonluk iş + memleket
const block=summerBlockReason();
h+=cardHtml('🏖️ Sezonluk iş · Bodrum otel','30 gün çalış · +'+fmt(SEASONAL_PAY)+'₺ · CV +2 · ayın sonunda yorgun dönersin',`<div style="display:flex;justify-content:flex-end;">${smallBtn('doSeasonalJob()','30 gün çalış','#C2410C',!!block||state.dayOfMonth>335||(state.summer&&state.summer.seasonal))}</div>`);
h+=cardHtml('🏠 Memlekete git','Yazın kalanını ailenle geçir · moral +35, enerji dolar · yeni yıla geçilir',`<div style="display:flex;justify-content:flex-end;">${smallBtn('goHometownSummer()','Memlekete git','#993556',!!block)}</div>`);
h+=`<div style="font-size:10px;color:${C.ts};text-align:center;margin:4px 0 10px;">💼 Yaz boyunca "İş ara"daki işler de açık.</div>`;
h+=`<button onclick="endSummerNow()" style="width:100%;font-size:12.5px;padding:11px;background:${block?'#C2C0B6':'#1F4A11'};color:white;border:none;border-radius:8px;cursor:pointer;font-family:inherit;font-weight:700;">${block?'⏳ '+block:'⏭️ Yeni akademik yıla geç'}</button>`;
return h;
}

// ── Gün kancası, görevler, rozet ───────────────────────────────
function careerOnNewDay(){
ensureCareerState();
if(state.gameOver)return;
if(state.semester==='yaz'&&state.dayOfMonth>365){advanceToNextYear();return}
if(state.semester==='yaz')(state.summerCourses||[]).forEach(c=>{const fd=c.yazFinal?dayCounterFor(c.yazFinal.month,c.yazFinal.day):332;c.schedule=(state.dayOfMonth>=304&&state.dayOfMonth<fd)?(c.summerSchedule||[]):[]});
if(getDeptId()==='tip'&&(state.year||1)===6&&state.semester!=='yaz'&&getCalDate(state.dayOfMonth).day===1){state.money+=INTERN_PAY;pushNotif('money','💉 İntörn maaşı yattı · +'+fmt(INTERN_PAY)+'₺')}
}
function careerTasks(tasks){
ensureCareerState();
const st=state.staj;
if(st&&st.active&&isWeekdayNow()&&state.hour<11&&st.lastDay!==state.dayOfMonth)tasks.push({text:'🏢 Staj günü ('+st.days+'/'+st.need+') · Kampüs → Staja git',urg:state.hour>=7?'urgent':'normal',time:'07–11',p:1.2});
if(state.semester!=='yaz')(state.clubs||[]).forEach(m=>{const c=CLUBS.find(x=>x.id===m.id);if(c&&state.dayName===c.day&&state.hour<=c.hour+1&&m.lastMeetDay!==state.dayOfMonth)tasks.push({text:c.emoji+' '+c.name+' toplantısı',urg:'normal',time:c.hour+':00',p:3})});
if(state.semester==='yaz'&&!(st&&st.active)&&!(state.summerCourses||[]).length)tasks.push({text:'☀️ Yaz planı: staj / yaz okulu / tatil (Kampüs)',urg:'info',time:'yaz',p:6});
}
function kampusBadge(){
if(stajDayAvailable())return{text:'!',bg:'#EF9F27',pulse:true};
const now=(state.clubs||[]).some(m=>{const c=CLUBS.find(x=>x.id===m.id);return c&&clubMeetingNow(c)&&m.lastMeetDay!==state.dayOfMonth});
if(now)return{text:'!',bg:'#1D9E75',pulse:false};
if(state.semester==='yaz'&&!(state.staj&&state.staj.active)&&!(state.summerCourses||[]).length)return{text:'☀',bg:'#B36B00',pulse:false};
return null;
}

// ── Bölüm / kulüp / ev olayları (engine.js randomEvents'e eklenir) ──
const notSummer=()=>state.semester!=='yaz';
randomEvents.push(
{id:'d_hackathon',weight:2,cooldown:30,condition:()=>getDeptId()==='blg'&&!state.pendingInvite&&notSummer(),fire:()=>{state.pendingInvite={from:'IEEE Kolu',initial:'🤖',color:'#3C3489',text:'Hafta sonu 24 saatlik hackathon var! Takıma katılır mısın?',label:'hackathon',cost:0,mood:10,energy:-55,academic:4,mins:720,winChance:clubMember('ieee')?0.4:0.25,winMoney:5000,winCv:8,winMsg:'🏆 Hackathon\'u kazandınız! +5.000₺ ödül · CV +8',loseMsg:'💻 Hackathon bitti · derece yok ama çok şey öğrendin · CV +1'};msg('💬 Hackathon daveti · görevlere bak')}},
{id:'d_deadline',weight:2,cooldown:14,condition:()=>(getDeptId()==='blg'||getDeptId()==='end')&&notSummer()&&state.courses.some(c=>c.type!=='lab'),fire:()=>{const c=state.courses.filter(x=>x.type!=='lab')[Math.floor(Math.random()*state.courses.filter(x=>x.type!=='lab').length)];c.bilgi=Math.min(100,(c.bilgi||0)+4);state.mood=clamp(state.mood-6);state.energy=clamp(state.energy-10);msg('⌨️ '+c.code+' proje teslimi · sabaha kadar uğraştın · bilgi +4, enerji -10')}},
{id:'d_kadavra',weight:4,cooldown:400,condition:()=>getDeptId()==='tip'&&(state.year||1)===1&&state.semester==='guz'&&state.dayOfMonth>=35,fire:()=>{state.mood=clamp(state.mood-8);state.academic=clamp(state.academic+4);msg('🫀 İlk kadavra dersi · midem bulandı ama çok şey öğrendim · mood -8, başarı +4')}},
{id:'d_nobet',weight:4,cooldown:5,condition:()=>getDeptId()==='tip'&&(state.year||1)>=5&&notSummer(),fire:()=>{state.energy=clamp(state.energy-35);state.mood=clamp(state.mood-8);state.academic=clamp(state.academic+3);state.money+=800;addCv('work',1);msg('🚑 Gece nöbeti · acil servis kaynıyordu · +800₺ nöbet ücreti · enerji -35')}},
{id:'d_hasta',weight:2,cooldown:15,condition:()=>getDeptId()==='tip'&&(state.year||1)>=4,fire:()=>{state.mood=clamp(state.mood+15);msg('💐 Bir hastan iyileşip teşekkür etti · "iyi ki varsınız" · mood +15')}},
{id:'d_tus',weight:2,cooldown:60,condition:()=>getDeptId()==='tip'&&(state.year||1)>=5&&!state.pendingInvite,fire:()=>{state.pendingInvite={from:'TUS dershanesi',initial:'📖',color:'#C9333B',text:'TUS hazırlık kampı · 3 gün yoğun tekrar. 4.000₺',label:'TUS kampı',cost:4000,mood:-4,energy:-30,academic:8,mins:480,winChance:1,winCv:6,winMsg:'📖 TUS kampını bitirdin · konular oturdu · CV +6'};msg('💬 TUS kampı teklifi · görevlere bak')}},
{id:'d_durusma',weight:2,cooldown:20,condition:()=>getDeptId()==='huk'&&notSummer(),fire:()=>{state.academic=clamp(state.academic+3);state.mood=clamp(state.mood+4);msg('⚖️ Çağlayan\'da gerçek bir duruşma izledin · kitaptakiler canlandı · başarı +3')}},
{id:'d_moot',weight:2,cooldown:30,condition:()=>getDeptId()==='huk'&&(state.year||1)>=2&&!state.pendingInvite&&notSummer(),fire:()=>{state.pendingInvite={from:'Moot Court Kulübü',initial:'⚖️',color:'#7A4B11',text:'Ulusal moot court yarışmasına takım arıyoruz. Pleading\'e gelir misin?',label:'moot court',cost:0,mood:6,energy:-35,academic:5,mins:600,winChance:clubMember('munazara')?0.4:0.22,winMoney:3000,winCv:8,winMsg:'🏆 Moot court\'ta birinci oldunuz! +3.000₺ · CV +8',loseMsg:'⚖️ Yarışma bitti · çeyrek finalde elendiniz · CV +1'};msg('💬 Moot court daveti · görevlere bak')}},
{id:'d_kanun',weight:2,cooldown:25,condition:()=>getDeptId()==='huk'&&notSummer(),fire:()=>{state.mood=clamp(state.mood-4);msg('📜 Sınavdan önce kanun değişti · notları baştan güncelledin · mood -4')}},
{id:'d_fabrika',weight:2,cooldown:25,condition:()=>getDeptId()==='end'&&notSummer(),fire:()=>{state.academic=clamp(state.academic+3);state.mood=clamp(state.mood+5);msg('🏭 Bölümle fabrika gezisi · üretim hattını canlı gördün · başarı +3')}},
{id:'d_vaka',weight:2,cooldown:30,condition:()=>getDeptId()==='end'&&(state.year||1)>=2&&!state.pendingInvite&&notSummer(),fire:()=>{state.pendingInvite={from:'IE Kulübü',initial:'📊',color:'#1D9E75',text:'Vaka analizi yarışması var, takıma gelir misin?',label:'vaka yarışması',cost:0,mood:6,energy:-30,academic:4,mins:480,winChance:clubMember('iekulup')?0.4:0.25,winMoney:4000,winCv:8,winMsg:'🏆 Vaka yarışmasını kazandınız! +4.000₺ · CV +8',loseMsg:'📊 Finale kalamadınız ama jüri sunumu beğendi · CV +1'};msg('💬 Vaka yarışması daveti · görevlere bak')}},
{id:'c_kamp',weight:3,cooldown:20,condition:()=>clubMember('dagcilik')&&!state.pendingInvite&&notSummer()&&(state.dayName==='Cum'||state.dayName==='Cmt'),fire:()=>{state.pendingInvite={from:'Dağcılık Kulübü',initial:'⛰️',color:'#527E32',text:'Hafta sonu Uludağ kampı! Çadır, ateş, yıldızlar. 800₺',label:'kamp',cost:800,mood:30,energy:-40,hygiene:-25,mins:600};msg('💬 Kulüp kampı daveti · görevlere bak')}},
{id:'c_gosteri',weight:3,cooldown:40,condition:()=>clubMember('tiyatro')&&notSummer(),fire:()=>{state.mood=clamp(state.mood+18);addCv('comp',3);msg('🎭 Kulübün oyunu sahnelendi · salon ayakta alkışladı · mood +18, CV +3')}},
{id:'c_sergi',weight:2,cooldown:40,condition:()=>clubMember('fotograf')&&notSummer(),fire:()=>{state.mood=clamp(state.mood+12);addCv('comp',2);msg('📸 Kulüp sergisinde fotoğrafın asıldı · mood +12, CV +2')}},
{id:'c_konser',weight:2,cooldown:40,condition:()=>clubMember('muzik')&&notSummer(),fire:()=>{state.mood=clamp(state.mood+15);addCv('comp',2);msg('🎸 Kampüs konserinde sahne aldınız · mood +15, CV +2')}},
{id:'c_kermes',weight:2,cooldown:40,condition:()=>clubMember('gonullu')&&notSummer(),fire:()=>{state.mood=clamp(state.mood+10);addCv('comp',2);msg('🤝 Köy okulu için kermes düzenlediniz · mood +10, CV +2')}},
{id:'h_parti',weight:2,cooldown:14,condition:()=>state.housing==='ev'&&!state.pendingInvite,fire:()=>{state.pendingInvite={from:'Ev arkadaşın',initial:'🏡',color:'#3C3489',text:'Cumartesi evde parti verelim mi? Masrafları bölüşürüz, 800₺',label:'ev partisi',cost:800,mood:28,energy:-30,hygiene:-10,mins:300};msg('💬 Ev partisi fikri · görevlere bak')}},
{id:'h_bulasik',weight:2,cooldown:10,condition:()=>state.housing==='ev'&&state.home&&state.home.roommate,fire:()=>{const rid=state.gender==='kız'?'sude':'evren';const f=state.friends.find(x=>x.id===rid);if(f)f.affinity=Math.max(0,f.affinity-3);state.mood=clamp(state.mood-6);msg('🍽️ Bulaşık sırası yüzünden ev arkadaşınla tartıştınız · mood -6')}},
{id:'h_internet',weight:1,cooldown:20,condition:()=>state.housing==='ev',fire:()=>{state.mood=clamp(state.mood-4);msg('📶 Evin interneti 2 gün kesildi · kafede çalıştın · mood -4')}},
{id:'h_zam',weight:1,cooldown:150,condition:()=>state.housing==='ev'&&state.home,fire:()=>{state.home.rent=Math.round(state.home.rent*1.1/50)*50;state.rentDue=state.home.rent+UTILITY_FEE;pushNotif('money','📈 Ev sahibi %10 zam yaptı · yeni aylık '+fmt(state.rentDue)+'₺');msg('📈 Ev sahibi kiraya %10 zam yaptı · aylık '+fmt(state.rentDue)+'₺')}},
{id:'h_ozgur',weight:2,cooldown:12,condition:()=>state.housing==='ev'&&isAtEv(),fire:()=>{state.mood=clamp(state.mood+8);msg('🏡 Kendi evinde, kendi kurallarınla bir akşam · mood +8')}}
);

ACHIEVEMENTS.push(
{id:'stajyer',e:'🏢',n:'Stajyer',d:'İlk stajını tamamladın',c:s=>((s.cv&&s.cv.staj)||0)>=1},
{id:'kulupcu',e:'🎭',n:'Kulüpçü',d:'Bir kulübe üye oldun',c:s=>(s.clubs||[]).length>=1},
{id:'kendi_evim',e:'🏡',n:'Kendi Evim',d:'Yurttan eve çıktın',c:s=>s.housing==='ev'},
{id:'yaz_okulu',e:'☀️',n:'Yaz Okulu',d:'Alttan bir dersi yaz okulunda verdin',c:s=>!!s._achSummerPass},
{id:'mezun',e:'🎓',n:'Mezun!',d:'Üniversiteden mezun oldun',c:s=>s.gameOver==='graduated'}
);
