# Yurt Simülatör — İlerleme Notları

> **Son güncelleme: 2026-11-29 · BÖLÜMLER + ÇOK YILLIK AKADEMİK AKIŞ + YAZ + KULÜP/CV + EVE ÇIKMA ✅**
> (ayrıntı hemen aşağıda). Stage D (Capacitor/Codemagic) durumu değişmedi — aşağıdaki eski notlar geçerli.

---

## 🎓 BÖLÜMLER + 1→4/6. SINIF + YAZ + KULÜP/CV + EVE ÇIKMA (2026-11-29) — ✅ TAMAMLANDI

Kullanıcı isteği: oyunu uzat (1→4. sınıf), cinsiyete göre farklı bölümler, "düz olmasın", görsellere dokunma,
ek özellikleri izin alarak ekle. Kullanıcı kararları (AskUserQuestion):
**Tıp 6 yıl** · **gerçekçi akademik kurallar** · **bölümler belirgin farklı** · ek: **yaz dönemi, kulüpler + CV, eve çıkma**
("İstanbul'da gez" önerisi seçilmedi).

### Yeni dosyalar
- `src/curriculum.js` — `DEPTS` (4 bölüm: okul/kampüs/yıl/devamsızlık/sınav zorluğu/imzacı/özel ders/staj/iş/kariyer)
  + `CURRICULUM` (BLG/HUK/END 4 yıl, TIP 6 yıl; yıl-1 BLG ve HUK eski sabit derslerle birebir) + üreteç
  (`buildSemesterCourses`, `makeCourse`, `SLOT_TEMPLATE`, sınav tarihi dağıtımı güz ≤ 13 Ocak / bahar ≤ 26 Haziran).
- `src/screens/career.js` — bölüm yardımcıları, transkript/yıl sonu/alttan/mezuniyet/uzatma/ilişik, yaz dönemi
  (staj, yaz okulu, sezonluk iş, memleket), kulüpler + CV, eve çıkma, Kampüs/Yaz/Mezuniyet modalları,
  bölüm/kulüp/ev rastgele olayları (randomEvents'e push), 5 yeni başarım.

### Değişen davranışlar (özet)
- Karakter oluşturmada cinsiyetten sonra **bölüm seçici** (erkek: BLG/Tıp/Hukuk, kız: Hukuk/Tıp/Endüstri).
  `selectGender` varsayılan bölümü atar → smoke'un eski akışı (`selectGender`→`finishCharCreation`) aynen çalışır.
- Okul adı, rota (süre 25–105 dk, metro ekranı), imzacı, yemekhane adı, fest adı, özel ders konusu bölüme göre.
  Freelance kodlama artık sadece BLG'de (END'de veri analizi freelance'i var).
- **GANO birikimli**; FF → ertesi yıl alttan; mezuniyet şartı FF yok + GANO ≥ 2.00 + (BLG/END) 2 staj.
  Uzatma yılı, azami süre (program+2), ilişik kesme. Karne yeni duruma göre buton gösterir.
- Bahar sonu (gün 300) → karne → **yaz dönemi** (Temmuz–Ağustos oynanabilir) → gün 366'da yeni yıl.
- Ana ekrana **🏛️ Kampüs** kutucuğu (14 kutucuk, ızgara hâlâ 5 satır).
- Hata düzeltmeleri: Mert/Emre davetleri kız oyununda çıkıyordu; "BLG Fest" herkese geliyordu; kayıt yüklemede
  kız dersleri "HUK ile başlamıyorsa" Hukuk'a çevriliyordu (artık sadece bölümsüz eski kayıtlarda);
  karakter ekranında kız→erkek dönüşte yurt/date listesi geri gelmiyordu; tam gün derste enerji sıfırlanıyordu
  (ders enerjisi en fazla 45); `takeExamNow` aynı kodlu yaz okulu dersini değil eski dersi buluyordu.
- `build/smoke.js`: Chrome yolunu kendisi bulur + `career` / `career end` kontrolleri + `shot-char-dept/kampus/summer/graduation.png`.
- `CLAUDE.md` güncel modüler mimariye göre baştan yazıldı (eski "tek dosya / satır ~447 kopya" notları kaldırıldı).

### Doğrulama
- `npm run smoke` → `ERRORS = NONE`; `career = {depts: hepsi ✓, karne, yaz, alttan MTH101, yaz okulu notu, yıl 2 BLG201, alttanSonra 0}`.
- Ayrıca oturumda 65 kontrollü derin simülasyon (scratchpad, repo dışı): 6 kombinasyon kurulumu, BLG 4 yıl
  (alttan + yaz okulu + 2 staj + mezuniyet), END uzatma yılı, Tıp 6 yıl (intörnlük + maaş), ilişik kesme,
  azami süre, eve çıkma + evden çıkarılma, kulüp/yönetim kurulu, yarışma ödülü, kayıt/yükleme + eski kayıt göçü,
  tüm yeni modallar → hepsi geçti, konsol hatası yok. Ekran görüntüleriyle görsel uyum kontrol edildi.

### Olası sonraki işler (kullanıcıya sorulmadı / önerilebilir)
- "İstanbul'da gez" (semt gezileri + rastgele karşılaşmalar) — önerildi, bu turda seçilmedi.
- Erasmus (3. sınıf, GANO ≥ 2.5) · bayram tatilleri · arkadaş doğum günleri.
- Yıl-1 dışında eski kayıtlar: bölümsüz eski kayıtlar yıl sonunda bir sonraki yılın gerçek müfredatına geçer
  (eski "aynı dersler tekrar" yılları transkripte o kodlarla işlenir) — kabul edilebilir uyumluluk.

---

> Önceki üst bilgi (2026-07-25) · **STAGE D (Capacitor) DEVAM.** iskele + deps + cap init ✅; **offline ikon fontu ✅**
> (Tabler webfont `assets/tabler/`'e indirildi, CDN bağımlılığı kalktı); **splash-screen + status-bar eklentileri ✅**;
> **Görevler paneli mobil scroll/esnek yükseklik ✅** (iPhone 11 doğrulandı; küçük SE ekranı **opsiyonel ertelendi**,
> 4-sütun ızgara değişikliği **yapılmayacak** — kullanıcı kararı); **gerçek app ikonu + splash ✅**
> (şeritli "YurtSim" varyantı — kullanıcı seçimi; `build/icon.js` üretir, `assets/*.png` commit'li).
> Kalan: `npx cap add android/ios` (native projeler) KULLANICIDA (Android Studio/Xcode gerektirir).
> Elden geçirme ✅ (bug/refaktör/içerik/denge/UX-ilk3). Stage D detayı: aşağıda "🚀 STAGE D" bölümü.
> appId=`com.onurra.yurtsim`, appName="Yurt Simülatör", webDir=`www` (build/www.js montajı). Capacitor 8.4.2.
>
> **Codemagic iOS build ✅ (kod tarafı):** `codemagic.yaml` yazıldı (2 workflow: imzalı TestFlight +
> imzasız doğrulama); `ios/` artık gitignore'da, CI'da `npx cap add ios` ile üretiliyor.
>
> **▶ Devam noktası (SIRADA):** **Codemagic UI kurulumu + ilk build KULLANICIDA** —
> App Store Connect API key → Codemagic integration adı **`YurtSim ASC`** → repo bağla →
> `ios-testflight` workflow'unu çalıştır. Adımlar: README "Codemagic (iOS bulut derleme)".
>
> **CI düzeltmeleri (2026-07-28):** ilk `ios-testflight` denemesi iki kez patladı →
> (1) `codemagic.yaml` Node 20'ye pinliydi, Capacitor 8 CLI Node≥22 istiyor → `node: 22` +
> `npm ci` öncesi `node_check` adımı; (2) `capacitor.config.ts` Node 22'de runtime TS parse'ında
> `reading 'CommonJS'` hatası veriyordu → config **`capacitor.config.json`**'a çevrildi (`.ts` silindi;
> CLI `.ts`'i `.json`'a tercih ettiği için dosya geri eklenmemeli);
> (3) Step 9 `.ipa derle` → `--workspace ios/App/App.xcworkspace` yolu yok dedi: Capacitor 8
> iOS'u **SPM** şablonundan üretiyor (`ios-spm-template.tar.gz`), Podfile/xcworkspace hiç
> oluşmuyor → yeni `detect_xcode_target` adımı hedefi (`XC_TARGET_KIND`/`XC_TARGET_PATH`)
> runtime'da bulup hem imzalı hem imzasız workflow'a veriyor.
>
> **Oluşan dosyalar (Stage D):** `package.json`, `package-lock.json`, `capacitor.config.json`, `build/www.js`,
> `build/icon.js`, `assets/*.png` (ikon+splash kaynakları), `assets/tabler/` (offline webfont) +
> değişenler: `index.html` (viewport/meta +
> `.app-frame`/`.app-bezel` + yerel font linki), `src/styles.css` (mobil media query), `src/screens/extras.js`
> (`initNativeShell()`), `README.md`, `.gitignore` (`www/`). node_modules/ ve www/ gitignore'da (üretilen).

---

## 🔧 OYUN ELDEN GEÇİRME (2026-07-14 → 07-15) — ✅ TAMAMLANDI

Kullanıcı Stage D'den önce oyunu 4 boyutta elden geçirmek istedi: **denge, bug avı, içerik, UX** ("hepsini yap").
4 paralel keşif ajanı raporladı; bulgular birleştirildi. Denge şiddeti kullanıcı seçimi = **Orta**.
**Sonuç:** Buglar ✅ · Refaktör ✅ · İçerik ✅ · Denge ✅ · UX ✅ (ilk 3 madde; kalan 3 madde kullanıcı kararıyla atlandı).

### 🖥️ Oyunu çalıştırma (genel test için)
- **En basit:** `index.html`'e çift tıkla / tarayıcıya sürükle. Modüller klasik `<script src>` olduğu için
  `file://` üzerinden sorunsuz yükleniyor (smoke testi de `file:///…/index.html` ile 0 hata veriyor).
- **Yerel sunucu (istersen):** proje kökünde `python -m http.server 8000` → `http://localhost:8000`.
- **Canlı:** GitHub Pages → `https://Onurra.github.io/yurtsim/` (push edilen `main` yayınlanır; şu an
  çalışma `stage-a-refactor` branch'inde — Pages'e yansıması için main'e merge gerekir).
- **Otomatik smoke:** `node build/smoke.js` (headless Chrome, 0 hata beklenir).

### ✅ BİTEN — Buglar (hepsi düzeltildi, smoke test 0 hata + `exam flow` testi eklendi)
1. **KRİTİK — Sınav gece yarısı otomatik FF.** `checkExamsToday` (campus.js) artık okulda değilsen sınavı
   erken FF yapmıyor (`atSchool` guard). Uyuyarak sınav gününe giren oyuncu artık "Sınava gir" butonuyla
   girebiliyor; girmezse ertesi gün `failMissedExams` FF+kaçırıldı yapıyor. **smoke.js'e `exam flow` testi
   eklendi** (asleepNoAutoFF / atSchoolGraded / missedFF → hepsi geçiyor).
2. **Sevgili tatili günleri yutuyordu** (saat ilerliyor, dayOfMonth artmıyordu → kira/takvim desenkron).
   `gfAction` trip kolu artık `processDayTransition()`'ı gün başına çağırıyor (life.js).
3. **Kız HUK113 güz finali alınamadan FF oluyordu** (dönem gün 134'te bitiyor, final gün 135). Güz bitiş
   eşiği **134 → 136** yapıldı (campus.js `checkSemesterEnd`). Erkek son final gün 133, etkilenmiyor.
4. **Sevgili widget avatarında "undefined"** — date objelerinde `initial` yok; `${gf.initial}` → `${(gf.name||'?')[0]}` (life.js).
5. **Akbil metni tutarsızlığı** — "-31.27 ₺" gösteriliyor, kod 31₺ kesiyor. Metin "-31 ₺" yapıldı (campus.js).
6. **inviteTemplates cinsiyet bug'ı** — tek liste sadece erkek id'leri içeriyordu; kız oyununda affinity
   ıskalanıyor + yanlış isim çıkıyordu. `inviteTemplatesErkek` + `inviteTemplatesKiz` + `getInviteTemplates()`
   yapıldı (data.js), `maybeSpawnInvite` güncellendi. Yeni davetler de eklendi (erkek: Salih/Evren/Kerem-çalışma;
   kız: Leyla/Sude/Nazlı/Eylül/Umay/Yıldız).

### ✅ BİTEN — Refaktör (CLAUDE.md'nin uyardığı duplicate yok edildi)
- **`processDayTransition(autoMissed)`** engine.js'e eklendi. Gün-geçiş bloğu ESKİDEN advance() ve doSleep()'te
  KOPYALANMIŞTI (satır ~447/~1691 uyarısı) → artık tek kaynak. advance(), doSleep() ve gf-trip bunu çağırıyor.
- **`ALLOWANCE=7000`** sabiti (harçlık, eski 10000). Denge değişikliği + tek kaynak (artık çift-edit yok).
  ⚠️ CLAUDE.md'deki "gün-geçiş bloğu iki yerde kopya" notu ARTIK GEÇERSİZ — bitince CLAUDE.md güncellenecek.

### ✅ BİTEN — İçerik (kısmen)
- inviteTemplates cinsiyet fix + genişletme (yukarıda, bug #6).
- **`acceptInvite`'a genel "risk/yakalanma" mekaniği eklendi** (campus.js): `caughtChance/caughtMood/
  caughtAcademic/caughtMoney/caughtMsg` alanları. ⚠️ ŞU AN KULLANAN YOK — tek tüketicisi `kopya_teflif`
  olayıydı, o da REDDEDİLEN blokta (aşağı bak). Zararsız dormant kod; blok eklenince aktif olur.

### ✅ EKLENDİ — Yeni rastgele olaylar bloğu (kullanıcı "hepsini ekle" dedi, 2026-07-15)
Aşağıdaki 8 olay `engine.js` `randomEvents` dizisine (toilet_paper'dan sonra) eklendi. `kopya_teflif`
`acceptInvite`'taki caught/yakalanma mekaniğini aktive etti (artık dormant değil). smoke test 0 hata.
**Eklenen olaylar (verbatim):**

```js
{id:'sinav_stres',weight:3,cooldown:6,condition:()=>state.courses.some(c=>['guzVize','guzFinal','baharVize','baharFinal'].some(k=>{const d=c[k];if(!d)return false;const dl=daysUntilDate(d);return dl>=0&&dl<=3&&!c[k+'Note']})),fire:()=>{state.mood=clamp(state.mood-6);state.energy=clamp(state.energy-4);msg('😰 Sınav haftası stresi · kütüphaneler tıklım tıklım · mood -6')}},
{id:'harc_yatir',weight:2,cooldown:40,condition:()=>state.money>=1200,fire:()=>{const h=800+Math.floor(Math.random()*400);state.money=Math.max(0,state.money-h);state.mood=clamp(state.mood-5);msg('🧾 Katkı payı/harç son gün · '+h+'₺ yatırdın · mood -5')}},
{id:'edevlet',weight:2,cooldown:25,condition:()=>true,fire:()=>{state.mood=clamp(state.mood-3);msg('📄 Öğrenci belgesi lazım oldu, e-Devlet çöktü · 40 dk uğraştın · mood -3')}},
{id:'hoca_muhabbet',weight:2,cooldown:10,condition:()=>/Kampüs|Kütüphane/i.test(state.location),fire:()=>{state.academic=clamp(state.academic+3);state.mood=clamp(state.mood+4);msg('👨‍🏫 Hocayla koridorda sohbet · "aferin, derse devam et" · başarı +3')}},
{id:'kantin_muhabbet',weight:3,cooldown:5,condition:()=>true,fire:()=>{state.mood=clamp(state.mood+6);msg('☕ Kantinde çay muhabbeti · dünyayı çözdünüz · mood +6')}},
{id:'bit_pazari',weight:1,cooldown:20,condition:()=>state.money>=200,fire:()=>{if(Math.random()<0.5){state.money-=150;state.academic=clamp(state.academic+2);state.mood=clamp(state.mood+6);msg('📚 Bit pazarında 2. el ders kitabı · 150₺ · kelepir · başarı +2')}else{state.money-=100;state.mood=clamp(state.mood+5);msg('🛒 Bit pazarından ikinci el mont · kelepir · mood +5')}}},
{id:'metro_arizasi',weight:2,cooldown:8,condition:()=>true,fire:()=>{state.mood=clamp(state.mood-4);state.energy=clamp(state.energy-3);msg('🚇 M2 arızalandı, herkes perona yığıldı · 30 dk rötar · mood -4')}},
{id:'kopya_teflif',weight:2,cooldown:15,condition:()=>!state.pendingInvite&&/Kampüs|Kütüphane/i.test(state.location)&&state.courses.some(c=>['guzVize','guzFinal','baharVize','baharFinal'].some(k=>{const d=c[k];if(!d)return false;const dl=daysUntilDate(d);return dl>=0&&dl<=2&&!c[k+'Note']})),fire:()=>{state.pendingInvite={from:'Sınıftan biri',initial:'?',color:'#7A4B11',text:'Sınavda kopya çekelim mi, kağıdı paylaşırız. Riskli ama...',label:'kopya (riskli)',cost:0,mood:-8,academic:5,mins:5,caughtChance:0.35,caughtMood:20,caughtAcademic:8,caughtMsg:'😱 Gözetmen kopyayı gördü! Sınav iptal + disiplin · başarı -8 · mood -20'};msg('😬 Kopya teklifi geldi · görevlere bak')}}
```
Ekleme yeri: `engine.js`, `{id:'toilet_paper',...}` satırının SONUNA `,` koyup bu 8 satır, sonra `];`.
Not: `kopya_teflif` `acceptInvite`'taki caught mekaniğini kullanır (o kod zaten eklendi).

### ✅ BİTEN — Denge (Orta; hepsi yapıldı 2026-07-15)
- ✅ Harçlık 10000→7000 (ALLOWANCE).
- ✅ Kira 1000→1500 (`state.rentDue`, state.js:10; `rentCycle`/`payRent` state.rentDue'yu okur, tek kaynak yeterli).
- ✅ İddia +EV değil artık: ödeme 1.8→1.5 (data.js). Seviye tavanı 0.60 × 1.5 = 0.90 EV (<1) → hep -EV.
- ✅ Sınav notu formülü: `randF *12-2`→`*12-6` (ort 0); bilgi 0.65→0.75, energy/mood 0.10→0.07 (campus.js `doExam`).
- ✅ Hijyen düşüşü 0.02→0.035/dk (engine.js `advance` stat decay).
- (Sert seçenekler — geçme eşiği 1.0→1.5, min uyku, iş maaşları — Orta'da ATLANDI.)

### ⬜ KALAN — İçerik (davet fix dışındakiler)
- REDDEDİLEN rastgele olaylar (yukarıda, karar bekliyor).
- Yeni mekânlar: ev partisi/nargile/konser/PS cafe (`data.js` `entertainment.outings`).
- Yeni işler (`data.js` `jobs`/`jobsKiz` — özellikle kıza freelance dengi).
- Yeni takvim günleri: 18 Mart, 23 Nisan, 1 Mayıs, vize haftası (`extras.js` `calendarEvents`).

### ✅ UX / his (2026-07-15) — ilk 3 madde yapıldı, kalan 3 kullanıcı kararıyla ATLANDI
1. ✅ **Toast ekran ortasından ALTA taşındı** — `index.html` `#toast` `top:50%`→`bottom:96px`,
   `transform` `translate(-50%,-50%)`→`translateX(-50%)`; `engine.js` msg() göster/gizle transform'ları
   güncellendi (alttan yukarı kayarak girer, aşağı kayarak çıkar). Artık tıklanan içeriği kapatmıyor.
   (Ayrıca: `personal.js` cüzdan modalındaki hardcoded "10.000₺" harçlık → `${fmt(ALLOWANCE)}₺` = 7.000, tutarsızlık giderildi.)
2. ✅ **Stat çubukları animasyonlu + kritik uyarı** — `ui.js` bar render "bir kez kur, sonra yamala" yapısına
   çevrildi (fill div stabil id'li → `transition:width 0.45s` gerçekten animasyon yapar; eski wholesale
   innerHTML'de olmuyordu). Kritikte (val≤20) `.barCrit` class + kırmızı (#E5484D) + `barPulse` yanıp sönme
   (`styles.css`). smoke: `bars ux={hasTransition,critClass,critColor,normalNotCrit,clearsWhenRecovered,widthTracks}` hepsi ✅.
3. ✅ **Başarım toast'ları kuyruğa alındı** (yıl sonu "siyah duvar" fix) — `extras.js` `checkAchievements`
   artık anında `showAchievementToast` çağırmıyor, `_achQueue`'ya push edip `pumpAchQueue()` çağırıyor.
   Pump aynı anda en fazla **3 kart** gösterir, gerisini ~650ms aralıkla damla damla akıtır. smoke:
   `ach queue={unlocked:11,visibleImmediately:1,stillQueued:10,capped:true}` + `ach drain={visibleMid:3,cappedMid:true,queueShrinking:true}`.
4. ⏭️ ATLANDI — Kullanılmayan `screenFade`'i modallara uygula (`ui.js`/`styles.css:108`).
5. ⏭️ ATLANDI — Para değişiminde flash + kısa sayaç (`ui.js` `#money`).
6. ⏭️ ATLANDI — Modal geri oku alt-navigasyon bilsin; locationPill affordance; rozetleri tıklanabilir yap.
   (Kullanıcı "UX'i burada kesiyoruz, kalanlar gerek yok" dedi 2026-07-15. İstenirse ileride açılabilir.)

### Doğrulama komutu
`node build/smoke.js` — 0 hata olmalı; `exam flow` + `msg invite` satırlarına bak.

---

## ⚠️ ÖNEMLİ: Doğru kaynak sürüm
Stage A ilk başta yerel `yurtsim (2).html` (2265 satır) üzerine yapılmıştı — ama bu
**ESKİ** bir snapshot'tı. GitHub'daki `origin/claude/laughing-pascal-16yzz7` branch'i
(2496 satır, 11 commit) daha yeni ve şu ekstra sistemleri içeriyor: hava/mevsim,
sağlık/hastalık, gece çalışma, takvim olayları, bildirimler+app rozetleri, yıl sonu
karne & çok yıllık, fitness/"Bakım & Spor", ekonomik oyun sonu (kira→yurttan atılma).

**Stage A bu 2496-satırlık DOĞRU sürüme yeniden uygulandı.** Çalışma `stage-a-refactor`
branch'inde (base = `origin/claude/laughing-pascal-16yzz7`). Eski (yanlış) refaktör
`master` branch'inde duruyor, kullanılmayacak.

### Git durumu (henüz push/commit edilmedi — kullanıcı merge kararı verecek)
- `master`: eski/yanlış refaktör (2265 kaynak). Kullanma.
- `stage-a-refactor`: **doğru** refaktör (2496 kaynak), `origin/claude/...` üstüne. Aktif branch bu.
- `origin/main`: tek "İlk commit" (2114 satır, eski taban).
- `origin/claude/laughing-pascal-16yzz7`: 11 commit, en güncel monolit (bizim base'imiz).

## Genel Plan (4 aşama + elden geçirme)
- **A. Refaktör** ✅ Tamamlandı
- **B. Görsel cila + design token + dark mode** ✅ Tamamlandı
- **C. Yeni özellikler** ✅ Tamamlandı (Save/Load, Mesajlaşma, Çalış mini-oyunu, Başarım+Karne; Ayarlar genişletme atlandı)
- **Elden geçirme (D öncesi)** ✅ Tamamlandı (bug/refaktör/içerik/denge/UX — bkz. en üstteki "🔧 OYUN ELDEN GEÇİRME")
- **D. Capacitor paketleme** ⏳ **BAŞLADI** (iskele+deps+cap init ✅; `cap add` native kısmı kullanıcıda — bkz. "🚀 STAGE D")

---

## 1) Şu ana kadar ne yapıldı — Stage A (REFAKTÖR) ✅

Tek dosyalık `yurtsim (2).html` (2265 satır, ~1.1MB) **davranışı birebir korunarak**
modüllere bölündü. Orijinal dosya **silinmedi**, yedek olarak duruyor.

### Oluşturulan yapı (2496 kaynak → 12 JS modülü)
```
index.html                 ← HTML kabuğu; <style> yerine <link>, <script> yerine sıralı <script src>
src/
  styles.css               ← head içindeki <style> bloğu (kaynak satır 8–25)
  data.js                  ← palet C, FRIENDS, tüm dünya verisi (yemek/iş/kredi/eğlence/gf), yemek+takvim helper'ları
  state.js                 ← global `state` objesi + müfredat (guz/bahar courses)
  engine.js                ← randomEvents, advance(), toast/msg, openModal/closeModal
  ui.js                    ← getLocationInfo, render(), showCharCreation
  screens/
    campus.js              ← davetler, çalış/kütüphane, ulaşım, derse katılım, sınav, GANO, dönem
    life.js                ← çamaşır, ulaşım, dışarı, oyun/kumar, arkadaş, date, sevgili, görev widget
    schedule.js            ← haftalık ders programı + sınav takvimi modalları
    misc.js                ← yemek modalı, avatar üretici, imza, eğlence modalı
    personal.js            ← sevgili modalı, zaman atla, reels, uyku, alışveriş, mesaj verisi
    onboarding.js          ← karakter oluşturma akışı
    menu.js                ← app ikonu, save/load, avatarlar, ayarlar, dev araçları, ana menü, intro
    extras.js              ← ★YENİ SİSTEMLER★ hava/mevsim, sağlık, gece çalışma, takvim olayları,
                              bildirimler, yıl sonu karne, çok yıllık, fitness, oyun sonu + boot setTimeout
build/                     ← yardımcı scriptler (üretime dahil değil, .gitignore'a eklenmeli)
  slice.js                 ← monolit'i kesen script (line-coverage assert'li, kaynak: build/_claude.html)
  smoke.js                 ← headless Chrome boot testi (CDP, npm bağımlılığı yok, temiz profil)
  _claude.html             ← 2496-satırlık monolit kaynağı (slicer bunu okur)
  shot-*.png               ← doğrulama ekran görüntüleri
```
Yükleme sırası: data → state → engine → screens(campus,life,schedule,misc,personal) → ui
→ onboarding → menu → **extras** (extras EN SON: 2. render katmanı + boot burada).

### Nasıl bölündü / kritik kararlar
- **Klasik `<script>` (ES module DEĞİL).** Tüm butonlar `onclick="globalFn()"` kullanıyor;
  ES module'e geçmek hepsini kırardı. Klasik scriptler global scope'u paylaşır → davranış aynı.
- **Yükleme sırası önemli:** tek eager bağımlılık `state` → `FRIENDS_ERKEK`.
  Bu yüzden `data.js`, `state.js`'den ÖNCE yüklenir. (Slicer, dünya verisi bloğunu
  [orijinal 280–439] state'in önüne çekiyor; güvenli çünkü hepsi lazy/pure.)
- Kod **satır bazında** kesildi; `slice.js` her orijinal satırın (169–2262) tam olarak
  bir modüle gittiğini assert ediyor → hiçbir kod kaybolmadı/çoğalmadı.
- `render` monkeypatch'i (`render=function(){_origRender();saveGame()}`) menu.js'te korundu.

### Doğrulama (hepsi geçti ✅)
- `node --check` — her modül + birleştirilmiş hali (redeclare/TDZ/syntax yok)
- Headless Chrome smoke test: **0 console hatası**, ana menü render oluyor,
  yeni oyun → karakter oluşturma → oyun akışı çalışıyor, modallar (schedule/food) açılıyor.
- Çalıştırmak için: `node build/smoke.js`

### Not: zaten VAR olan özellikler (Stage C'de "yeni" sanılmasın)
- **Save/Load zaten çalışıyor** (`SAVE_KEY='uni_sim_save_v1'`, `saveGame/loadGame/resetGame`,
  ana menüde "Devam et / Yeni oyun"). Stage C'de sağlamlaştırılacak, sıfırdan yazılmayacak.
- **Çalışma/bilgi sistemi zaten var** (`state.courses[].bilgi`, `studyForCourse`, kütüphane).
  Stage C'deki "çalış mini-oyunu" bunun ÜSTÜNE kurulacak.
- iOS statusbar var ama basit (emoji 📶🔋). Stage B'de gerçekçi yapılacak.

---

## 2) Stage B (GÖRSEL CİLA + DESIGN TOKEN + DARK MODE) ✅

**Tamamlandı (2026-07-10).** Davranış korundu, smoke test 0 hata (dark mode dahil).

### Ne yapıldı
- **Design token'lar** (`src/styles.css` `:root`): `--tp/--ts/--tt/--bt/--bg3` (metin/çizgi),
  `--surface` (kart), `--bg-app` (uygulama), `--splash`, `--sky`, `--radius-*`, `--shadow-*`,
  `--ghost`/`--ghost-hover` (modal ikon butonları).
- **`C` paleti CSS değişkenine köprülendi** (`data.js`): `C={tp:'var(--tp)',...}`. Böylece
  330+ inline style otomatik tema-duyarlı oldu; tema değişince **re-render gerekmeden** cascade eder.
  (Canvas/CSS-dışı kullanım yok — güvenli.)
- **Sabit renkler token'a bağlandı:** `background:white`→`var(--surface)` (57), `#F5F4EE`→`var(--bg-app)`,
  `color:#1F1F1D`→`var(--tp)`, `color:#5F5E5A`→`var(--ts)`, `#D5D2C8`→`var(--bt)`, `#E8E4D6`→`var(--bg3)`.
  **KORUNANLAR** (iki temada da koyu): `background:#1F1F1D` (toast/bezel/terminal LED/Kapat butonu),
  SVG `fill/stroke="#1F1F1D"` (dekoratif art), semantik pastel kartlar (`#FFF7E0` test, `#FCEBEB` tehlike).
- **Dark mode** (`extras.js`): sıcak-koyu palet (`:root[data-theme="dark"]` + `@media prefers-color-scheme`).
  `state.theme` = `'light'|'dark'|'auto'` (varsayılan **light**; `ensureExtState`'te set edilir, save'e girer).
  `applyTheme()` → `<html data-theme>`; `isDarkTheme()`; `setTheme()`. `getSkyColor()` artık tema-duyarlı
  (dark'ta koyu gökyüzü tonları). `updateExtrasUI` + boot'ta `applyTheme()` çağrılır.
- **Ayarlar modalında "🎨 Görünüm" kartı** (`menu.js` `themeSectionHtml()`): Açık/Koyu/Sistem seçici.
- **Bileşen cilası:** base `button` kuralına transition + `:active{scale(.97)}` + hover brightness.
  (Toast mood-renkleri & modal `modalSlideUp` animasyonu zaten koddaydı — korundu.)
- **Gerçekçi iOS statusbar** (`index.html`): emoji 📶5G🔋 yerine SVG sinyal çubukları + 5G + wifi +
  yeşil batarya; renkler `var(--tp)` → tema ile döner. Saat zaten oyun saati.

### Doğrulama
- `node build/smoke.js` — 0 hata. smoke.js'e **dark-mode testi** eklendi: `setTheme('dark')` →
  `shot-dark.png`, ayarlar → `shot-settings-dark.png`, `theme check` çıktısı (attr/surface/fns).
- Görsel: `shot-game.png` (light), `shot-dark.png`, `shot-settings-dark.png` — hepsi temiz/okunur.

### Not / gelecekte iyileştirilebilir (kritik değil)
- Semantik pastel kartlar (`#FFF7E0`, `#FCEBEB`) dark'ta parlak kalıyor (kasıtlı bırakıldı, toast gibi).
  İstenirse dark'ta translucent tint'e çevrilebilir.
- `.phone-screen *` üzerinde renk transition'ı var (tema geçişi yumuşak); istenirse kapsam daraltılabilir.

---

## 3) Sırada ne var

### Stage B — Görsel cila + design token + dark mode
- `styles.css`'e design token'lar: `--color-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--font-*`.
  Paleti mevcut `C={tp:#1F1F1D, ts:#5F5E5A, tt:#888780, bt:#D5D2C8, bg3:#E8E4D6}` ile uyumlu tut.
- Kart/buton/modal için tutarlı bileşen class'ları (yumuşak gölge, 12–16px radius, hover/active mikro-animasyon).
- Ekran geçişlerine slide/fade.
- Gerçek iOS statusbar (saat = oyun saati, sinyal çubukları, batarya ikonu SVG).
- Dark mode: token'ları light/dark ikiye ayır, ayarlardan toggle + `prefers-color-scheme`.
- Toast iyileştir: mood'a göre ikon+renk.
- ⚠️ Inline style'lar çok yerde JS'te üretiliyor; token'a çevirirken `C` sabitini
  CSS değişkenlerine köprüleyen bir yaklaşım gerekebilir (ör. `C` değerlerini
  `var(--color-...)` okuyacak şekilde ya da JS tarafında token map'i).

### Stage C — Yeni özellikler ✅ TAMAMLANDI
- ✅ Save/Load'u sağlamlaştır + "Yeni oyun" guard'ları.
- ✅ WhatsApp tarzı **Mesajlaşma ekranı** (arkadaşlar + sevgili; davetler buradan geliyor).
- ✅ Kütüphane **çalış mini-oyunu** (Odaklanma) → `bilgi`'yi ölçekli artırıyor → vize/final notunu etkiliyor.
- ✅ **Achievement/rozet** sistemi + dönem sonu **animasyonlu karne** (GANO sayaç).
- ⏭️ **Ayarlar ekranı genişletme**: ATLANDI (tema zaten Stage B'de eklendi).

### Stage D — Capacitor paketleme
- `capacitor.config`, `package.json` scriptleri.
- Telefon çerçevesi sadece web önizlemede; cihazda tam ekran (responsive).
- Safe-area (notch) desteği.
- Placeholder app icon + splash; README'ye `npx cap add ios/android` + build adımları.

---

## 4) Git durumu (2026-07-11)
- **Push edildi ✅:** `stage-a-refactor` → `origin/stage-a-refactor` (upstream kuruldu; PR açılabilir).
- **Commit'ler:** Stage A `02393e4` + Stage B `8e3ecd5` + Save/Load `1067827` + Mesajlaşma `988578e`.
- Aktif branch `stage-a-refactor`. Düzenli push ediliyor.

## 5) Yapılanlar / sırada (madde madde)

### ✅ TAMAM — Push
- `git push -u origin stage-a-refactor` yapıldı; smoke test 0 hata + `theme check` OK.

### ✅ TAMAM — Save/Load sağlamlaştırma (`1067827`, kullanıcı tarafından test edildi)
- `saveVersion` (v2) + `migrateSave()` hook — sürümsüz kayıt = v1 kabul, güncel şemaya damgalanır.
- `hasSaveGame()` — geçerli kayıt tespiti (menüdeki "devam et" mantığıyla birebir).
- `startNewGame` guard'ı — kayıt varsa `confirm` ile onay (yanlışlıkla silme engellendi).
- `loadGame` — bozuk/nesne olmayan kayıtta güvenli fallback.
- Not: guard `confirm()` ile (resetGame ile tutarlı). İleride oyunun kendi modal stiline çevrilebilir.

### ✅ TAMAM — WhatsApp tarzı Mesajlaşma ekranı (`988578e`, tarayıcıda doğrulandı 2026-07-12)
- Durum: commit + push edildi. `node build/smoke.js` 0 hata. Headless Chrome ile gerçek UI
  üzerinde tam akış doğrulandı: liste (8 kişi) · thread (baloncuk+geri+chip) · davet mesaj
  olarak düşüyor + Kabul/Reddet + okunmamış rozeti · quick-reply chip → giden yeşil baloncuk
  `state.chats`'e KALICI yazılıyor (save'e girer) · dark-mode okunur. Görüntüler: `shot-messages-*.png`
  (+`shot-messages-dark.png`). smoke.js'e chip-gönderme + dark-mode mesajlaşma testleri eklendi.
- "Mesajlar" (💬) app tile → sohbet listesi + kişi thread'i (baloncuklu, geri butonlu).
- Kişiler: sevgili (varsa) + tüm arkadaşlar (Anne dahil) + ders imza hocası.
- Davet/imza/tuvalet kağıdı ilgili kişinin thread'ine mesaj olarak düşer; aksiyonlar
  mevcut acceptInvite/declineInvite/openModal('signature')/orderToiletPaper'ı kullanır.
- Okunmamış rozeti (app tile'da yeşil sayaç) + kozmetik quick-reply chip'leri (state.chats, save'e girer).
- Ana ekran davet banner'ı (#invites) korundu; davet her ikisinde de görünür.
- Kod: personal.js (modül), campus.js (tile), personal.js renderModal maps, extras.js (ensureExtState+getAppBadge).

### ✅ TAMAM — Kütüphane çalış mini-oyunu (Odaklanma, `campus.js`, 2026-07-12)
- Kütüphane modalındaki "📖 Çalış" butonu artık düz +5 yerine **Odaklanma** mini-oyununu açar
  (`startStudyGame(code)` → `runFocusGame(c)`). Overlay `.phone-screen`'e eklenir (z-index 60,
  metro 50'nin ÜSTÜ), tema-duyarlı (`var(--sky)`/`var(--tp)`), `metroFadeIn` animasyonu.
- Mekanik: işaretçi ray üzerinde gidip gelir (her tur hız artar, yeşil alan daralır), oyuncu
  yeşil "odak" alanındayken **ODAKLAN** butonu ya da **Space** ile basar. 5 tur. Skor: çekirdek=🎯
  Mükemmel(2), yeşil=👍İyi(1.3), yakın=😐İdare eder(0.6), uzak=❌Işka(0). `Esc`/vazgeç = iptal (gain yok).
- İsabet oranı bilgi kazancını **+3–10** arası ölçekler (`finishStudyGame`: `gain=round(3+acc*7)`),
  düz +5 yerine. Bilgi sınav notunun ana çarpanı (`doExam`: `bilgi*0.65`) → mini-oyun notu etkiler.
  İyi çalışma (acc≥0.7) moral cezasını azaltır. Enerji -15, 2sa, `state.location='Kütüphane'`.
- Doğrulama: smoke `study game = {overlay:true, perfectGain:10, poorGain:3}`; görüntüler
  `shot-study-game.png` + `shot-study-game-dark.png` + `shot-library.png` (light+dark okunur).
- Not: `studyForCourse` (eski düz +5) kodda duruyor ama artık UI'dan çağrılmıyor (fallback/referans).

## 6) Sıradaki işler (madde madde)

### ✅ TAMAM — Görevler paneli scroll bugfix (`index.html`, commit `d0d7b17`)
- Ana ekrandaki Görevler paneli genişletilince liste ekran altına taşıp kayboluyordu (panel scroll yoktu).
- Fix: `#tasks`'e `max-height:168px;overflow-y:auto` — panel sığar, içi kaydırılabilir; alt stat bar yerinde.
- smoke: 40 satır enjekte → `clientHeight`=168'de kapandı, `scrollHeight`=920>168 (kaydırılabilir); mevcut görevler zaten sığıyor.

### ✅ TAMAM — Başarım sistemi Faz 1 (`extras.js`, commit `2e7ec7d`)
- İkiye bölündü (kullanıcı isteği): **Faz 1 = başarım sistemi** (bu), **Faz 2 = animasyonlu karne** (aşağıda).
- `ACHIEVEMENTS` kataloğu (15 başarım) + `checkAchievements()` (render sarmalında çağrılır, extras.js).
  `state.achievements` = {id→açılış günü}, save'e girer; `ensureExtState`'te `{}` ile doldurulur.
- Açılınca: `pushNotif` + `showAchievementToast()` — üstten kayan altın çerçeveli koyu kart
  (`#achToasts`, z70, `achIn` keyframe, 3.2sn sonra kaybolur, çoklu açılış üst üste yığılır).
- Ayarlar modalında **"🏅 Başarımlar"** bölümü (`achievementsSectionHtml()`, tema bölümünden sonra):
  2 sütunlu grid, açık=renkli emoji, kilitli=🔒 + "???", X/15 sayaç.
- Flag'ler ilgili aksiyonlara kondu: `_achAttended` (attendCourse), `_achExam`/`_achAA` (doExam),
  `_achFocusPerfect` (finishStudyGame acc≥0.999), `_achNight` (studyNight), `_achSick` (makeSick).
  Diğerleri doğrudan state'ten okunur (money/fitnessDays/relationship/affinity/iddiaLevel/wardrobe/year/gano).
- Doğrulama: smoke `achievements = {catalog:15, unlockedNight:true, unlockedRich:true, toast:true,
  settingsSection:true}`; görüntü `shot-achievements.png` (toast + Ayarlar bölümü, okunur). 0 hata.

### ✅ TAMAM — Faz 2: Dönem sonu animasyonlu karne (`extras.js`+`styles.css`, commit `e2cf34f`)
- `modalYearEndHtml` üstüne GÖRSEL katman (mevcut mantık/rozet/canAdvance korundu):
  - Satırlar/başlıklar kademeli fade-in (`yeReveal`, `animation-delay` ile stagger; rozet sayısına göre satır gecikmesi kayar).
  - Rozetler pop animasyonuyla belirir (`yePop`).
  - GANO `id="yeGano"` + `data-target`; `animateYearEndCountup()` 0.00'dan gerçek değere sayar (`setTimeout` hook, innerHTML sonrası çalışır).
  - `_yeShown` guard: yalnızca modal ilk açıldığında oynar (checkSemesterEnd'te `false`'a set edilir), re-render'da tekrarlamaz.
  - Tema-duyarlı: header gradient sonu + "Yeni oyun" butonu `white`→`var(--surface)` (dark okunur).
- Keyframe'ler `styles.css`: `yeReveal`, `yePop` (+ Faz 1'den `achIn`). smoke: `karne init={target:2.73,initialText:0.00,hasReveal:true,hasPop:true}`,
  `karne done={matchesTarget:true}`; görüntüler `shot-karne.png` + `shot-karne-dark.png` (light+dark okunur). 0 hata.
- NOT: Başarımları karneye ayrı entegre etmedim (mevcut ad-hoc badge listesi korundu, "mantığı bozma" gereği). İstenirse sonra birleştirilebilir.

### ⏭️ ATLANDI — Ayarlar ekranı genişletme (kullanıcı kararı)
- Stage C'nin bu son maddesi yapılmadı. Tema seçici zaten var (Stage B). Ses/zorluk gibi eklemeler
  şimdilik gerekmiyor; istenirse ileride ayrı bir iş olarak açılabilir.

### ✅ TAMAM — Görevler paneli mobil scroll/esnek yükseklik (`index.html`+`styles.css`, commit `76ae0d9`+`61e1def`, 2026-07-24)
iPhone Safari/Capacitor'da ana ekran Görevler paneli sorunluydu (sabit yükseklik + araç çubukları yüzünden alta itilip kesiliyordu). **Yalnızca panel + kısa-viewport ızgarası** dokunuldu; **oyun mantığı değişmedi**. **iPhone 11'de doğrulandı.**
- **Esnek yükseklik (`76ae0d9`):** sabit `max-height:168px` kaldırıldı → `clamp(84px, 22dvh, 168px)` (px→vh→dvh sıralı fallback, eski Safari). `.tasks-card`'a açık `min-height:112px` (flex item'da sayısal min-height, içeriğe dayalı otomatik minimumu devre dışı bırakır → kart gerçekten küçülür ama sıfıra inmez).
- **iOS akıcı scroll:** `-webkit-overflow-scrolling:touch` + `overscroll-behavior:contain` (scroll zinciri sayfaya taşmaz) + `touch-action:pan-y`.
- **Kaydırma ipucu:** `.tasks-wrap::after` alt kenar fade; yalnızca kaydırılabilir + sona gelinmemişken görünür (`updateTasksFade`, scroll/resize'a bağlı).
- **Kısa ekranda ikon ızgarası sıkışması (`61e1def`):** iOS'ta `100dvh`≈730px'e düşünce 5 satırlık ikon ızgarası paneli aşağı itiyordu. **Sadece dar+kısa viewport'ta** ikonlar küçülür: `≤820px` yükseklik → ikon 56→46px, padding 8→4, gap 6→4, etiket 10.5→10px; `≤700px` → ikon 40px, padding 3, etiket 9.5px. Masaüstü önizlemedeki 390×830 telefon (genişlik >480px) **hiç etkilenmez**.
- Ölçüm (headless Chrome, taşma / liste yüksekliği): 730→-16/84px · 780→-60/134px · 812→-92/166px · 844→-16/85px. `npm run smoke`: 0 hata.

### ⏭️ ERTELENDİ (opsiyonel) — Küçük SE ekranı (kullanıcı kararı, 2026-07-24)
Kullanıcı **iPhone 11 kullanıyor**, iPhone SE gibi çok küçük ekran onu etkilemiyor. Bu yüzden SE için ayrıca planlanan **4-sütun ikon ızgarası değişikliği YAPILMAYACAK** (opsiyonel olarak ertelendi). İhtiyaç olursa ileride ayrı iş olarak açılabilir; mevcut kısa-viewport ölçekleme (yukarıda) çoğu küçük ekranda zaten yeterli.

## 🚀 STAGE D — Capacitor paketleme (2026-07-16, DEVAM EDİYOR)

Kullanıcı seçimleri: appId=`com.onurra.yurtsim`, appName="Yurt Simülatör", platform=Android+iOS,
kapsam="iskele + npm install + cap init". Capacitor **8.4.2**.

### ✅ BİTEN (bu turda)
- **`package.json`** — scriptler: `build:www`, `smoke`, `sync` (build:www+cap sync), `copy`, `assets`
  (capacitor-assets), `open:android`, `open:ios`. Deps: `@capacitor/core`+`cli`+`android`+`ios`,
  devDep `@capacitor/assets`. `npm install` yapıldı (node_modules gitignore'da).
- **`build/www.js`** — webDir montaj scripti: `www/`'yi temizleyip `index.html`+`src/`'yi kopyalar
  (bundler yok; `yurtsim (2).html`/build/ hariç). `www/` **gitignore'da** (üretilen, kaynak değil).
- **`capacitor.config.ts`** — `npx cap init` ile üretildi: appId/appName/webDir=`www`.
- **Responsive + safe-area** (`index.html` + `styles.css`): viewport meta (`viewport-fit=cover`,
  `user-scalable=no`) + apple-mobile-web-app meta'ları + `theme-color`. Çerçeve div'lerine
  `.app-frame`/`.app-bezel` class'ı verildi. `@media (max-width:480px)`: bezel/padding/border-radius
  sıfırlanır, `.phone-screen` `100dvh`/`100vw` tam ekran olur, `env(safe-area-inset-*)` ile çentik korunur.
  Web önizlemede (geniş ekran) 390x830 telefon görünümü aynen durur.
- ~~**Placeholder ikon** — `assets/logo.svg`~~ → gerçek ikonla değiştirildi (aşağıya bak).
- **README.md** — mobil derleme adımları (önkoşullar, `cap add`, assets, sync/copy, open, smoke).
- Doğrulama: `node build/www.js` OK; `node build/smoke.js` 0 hata (viewport/responsive değişiklikleri kırmadı).

### ✅ TAMAM — Gerçek app ikonu + splash (`build/icon.js` + `assets/*.png`, 2026-07-25)
Kullanıcı seçimi: **"Şeritli"** varyant, şerit metni **"YurtSim"** (4 aday gerçek cihaz boyutlarında
sunuldu). Tasarım menüdeki `APP_ICON_SVG` ile aynı geometriden türetildi: krem gradyan zemin +
çiçek/artı battaniye deseni + −13° kahverengi şerit; metin Georgia italik (wordmark'ın fontu).
- **Üreteç `build/icon.js`** — 4 varyant (`a-serit` seçildi, `b-rozet`/`c-ranza-desen`/`d-ranza` duruyor).
  `--preview` → `build/_icon-preview/index.html` (adaylar 60/48/29/20pt + iOS/Android maskeleri, gitignore'da).
  `--write <varyant>` → `assets/*.png`.
- **Çıktı (commit'li):** `icon-only.png` 1024² (alfasız), `icon-foreground.png` 1024² (saydam),
  `icon-background.png` 1024², `splash.png` / `splash-dark.png` 2732².
- **Neden PNG, neden bu adlar (iki tuzak):**
  1. Şerit metni Georgia ile diziliyor → SVG kaynak bırakılsaydı Codemagic/CI'da font bulunmayıp
     başka bir serif'e düşerdi. Raster burada yapılıp commit'lendi.
  2. Tam taşma ikonun adı **`icon-only.png`** — `icon.png` olsaydı capacitor-assets onu *logo* sayıp
     splash'leri beyaz zeminde logodan üretir ve bizim `splash.png`'nin üzerine yazardı.
- **Android adaptive:** katmanlar **tam ölçekte** veriliyor; 108dp→72dp oturtmayı üreticinin yazdığı
  `ic_launcher.xml` `<inset 16.7%>` ile kendisi yapıyor (SVG'de ayrıca küçültmek %44'e düşürüyordu).
  Desen zemin katmanında, kelime işareti ön katmanda → launcher parallax'ında şerit desenin üstünde oynuyor.
- **Splash:** oyunun ana menüsüyle aynı kompozisyon — sayfa zemininde (açık `#F5F4EE` / koyu `#161410`)
  yuvarlak köşeli krem kutucuk. Native splash'tan web splash'a geçiş sıçramasız.
- **Doğrulama:** scratchpad'de sahte native iskeletle `capacitor-assets generate` çalıştırıldı →
  74 Android + 7 iOS varlık üretildi; `ic_launcher_*` katmanları inset+daire maskesiyle birleştirilip
  iOS `AppIcon-512@2x` ile karşılaştırıldı, aynı kompozisyon. `npm run smoke`: 0 hata.
- **Yan düzeltme:** `build/www.js` artık `assets/*.png`'yi webDir'e kopyalamıyor (web tarafı kullanmıyor;
  ~300KB boşuna app paketine giriyordu). `assets/tabler/` kopyalanmaya devam ediyor.

### ✅ TAMAM (kod tarafı) — Codemagic iOS build (`codemagic.yaml`, 2026-07-27)
Kullanıcı kararları: **Apple Developer hesabı VAR** (imzalı/TestFlight hedefi) · **`ios/` CI'da üretilecek**
(repo'ya commit edilmeyecek — native tarafta elle yazılmış dosyamız yok, tek kaynak `capacitor.config.ts`).

- **`codemagic.yaml` — 2 workflow** (ortak adımlar YAML anchor'ı ile paylaşılıyor:
  `npm ci` → `npm run build:www` → `npx cap add ios` (yoksa; varsa `cap sync ios`) → `npx capacitor-assets generate --ios`):
  1. **`ios-testflight`** (asıl) — `instance_type: mac_mini_m2`, `integrations.app_store_connect: YurtSim ASC`,
     imzalama **elle** (aşağıdaki 07-28 düzeltmesi) → `agvtool new-version -all $PROJECT_BUILD_NUMBER`
     → `xcode-project build-ipa`. Publishing: `app_store_connect` (auth: integration, `submit_to_testflight: true`,
     App Store'a gönderim kapalı) + e-posta bildirimi. Artifacts: `.ipa`, xcodebuild log, dSYM.
  2. **`ios-unsigned`** (yedek/doğrulama, Apple hesabı gerekmez) — `xcodebuild ... CODE_SIGNING_ALLOWED=NO`
     → `Payload/` klasörüyle elle `.ipa` zip'lenir (cihaza KURULAMAZ, sadece "derleniyor mu" testi).
- **Tetikleme elle** (`Start new build`); her push'ta derlemek için yaml'daki `triggering:` bloğu yorumda duruyor.
- **`.gitignore`:** eski `ios/App/Pods/` vb. satırlar → **`ios/` + `android/`** (üretilen) + CI çıktıları
  (`build/ios-dd/`, `build/ios/`, `build/ipa/`, `build/*.ipa`).
- **README:** "Codemagic (iOS bulut derleme)" bölümü — workflow tablosu + 5 adımlık bir kerelik kurulum
  (ASC API key → App ID/app kaydı → repo bağlama → **integration adı `YurtSim ASC`** → Start build) + tuzak notları.
- **Doğrulama:** `codemagic.yaml` js-yaml ile parse edildi, iki workflow'un env/scripts/artifacts'ı beklendiği gibi
  çözülüyor. ⚠️ YAML **merge key** (`<<: *anchor`) kullanılmadı — Codemagic destekliyor ama js-yaml 4 çözmüyor;
  riski sıfırlamak için `node/xcode/cocoapods` satırları her workflow'a **inline** yazıldı (script anchor'ları
  düz alias, her parser'da güvenli). `npm run smoke`: 0 hata (oyun kodu değişmedi).
- `typescript` package-lock'ta mevcut (darwin-arm64 optional binary dahil) → CI'daki `npm ci` sonrası
  Capacitor CLI `capacitor.config.ts`'i okuyabilir.

### 🔧 DÜZELTME — ilk build hatası: "No matching profiles found" (2026-07-28)
İlk `ios-testflight` build'i `No matching profiles found for bundle identifier com.onurra.yurtsim
and distribution type app_store` ile patladı.
- **Kök neden:** `environment.ios_signing` bloğu build BAŞLAMADAN çalışır ve yalnızca *var olan*
  profili arar — oluşturmaz. Hesapta App Store profili olmadığı için scripts'e hiç gelmeden patlıyordu.
- **Fix:** `ios_signing` bloğu **kaldırıldı**; imzalama `cap add ios`tan sonra elle yapılıyor:
  `keychain initialize` → `app-store-connect fetch-signing-files "$BUNDLE_ID" --platform IOS
  --type IOS_APP_STORE --certificate-key <anahtar> --create` → `keychain add-certificates`
  → `xcode-project use-profiles --project ios/App/App.xcodeproj`. `--create` eksik olanı üretir
  (Bundle ID kaydı + dağıtım sertifikası + App Store profili).
- **⚠️ Sertifika limiti tuzağı:** `fetch-signing-files` var olan sertifikayı ancak **eşleşen özel
  anahtarla** yeniden kullanır. Anahtar verilmezse her build yeni sertifika üretir → Apple'ın 2-3
  dağıtım sertifikası limiti dolar. Bu yüzden script: `CERTIFICATE_PRIVATE_KEY` env var'ı **varsa**
  onu kullanır (`@env:`), yoksa `openssl genrsa` ile üretip (`@file:`) logda uyarı basar.
  README'ye "bir kez üret → Codemagic'e Secure env var olarak kaydet" adımı eklendi.
- `--certificate-key` bilerek **her zaman** veriliyor: CLI dokümanı anahtar verilmediğinde
  `--create` davranışını netleştirmiyor (auto-generate mi, hata mı) — belirsizlik script'te kapatıldı.
- Doğrulama: yaml js-yaml ile parse edildi (`ios_signing present? false`, adım sırası doğru).

### ⬜ SIRADA — Codemagic UI kurulumu + ilk build (KULLANICIDA, tarayıcı işi)
1. App Store Connect → Users and Access → Integrations → **API key** oluştur (rol: App Manager);
   Issuer ID + Key ID + `.p8` (bir kez iner) sakla.
2. Developer portal → Identifiers → **`com.onurra.yurtsim`** App ID; sonra ASC → My Apps → **+ New App**.
3. [codemagic.io](https://codemagic.io) → GitHub ile giriş → `Onurra/yurtsim` reposunu ekle (yaml otomatik bulunur).
4. Codemagic → Integrations → App Store Connect → key ekle, **adı birebir `YurtSim ASC`** (yaml bu adı arar).
5. *(Önerilen)* `openssl genrsa -out cert_key.pem 2048` → PEM'in tamamını Codemagic'te
   **`CERTIFICATE_PRIVATE_KEY`** (Secure) env var'ı olarak kaydet → sertifika limiti sorunu olmaz.
6. Start new build → workflow **`ios-testflight`** → ~15–25 dk → `.ipa` artifact + TestFlight.
   Sorun çıkarsa önce `ios-unsigned` ile "derleniyor mu"yu ayrıştır.

### ⬜ KALAN — kullanıcı (native, bu makinede/Mac'te)
- **`npx cap add android`** → `android/` native projesi (Android Studio + JDK 17 gerekir). Sonra
  `npm run sync` → `npm run open:android` → cihazda/emülatörde Run.
- **`npx cap add ios`** → yerelde yalnızca **macOS**'ta. Windows'ta **gerekmiyor**: Codemagic her build'de
  kendisi üretiyor (yukarı bak).

### ✅ BİTEN — takip işleri (kod tarafı, 2026-07-22)
- **Offline ikon fontu ✅:** Tabler Icons webfontu (`@tabler/icons-webfont@3.31.0`) yerelleştirildi.
  `assets/tabler/tabler-icons.min.css` + `assets/tabler/fonts/tabler-icons.woff2` (woff/ttf fallback'leri
  atıldı — Android WebView/iOS WKWebView ikisi de woff2 destekler; CSS src'i woff2-only'ye indirildi,
  `./fonts/` göreli yolu korundu → başka url rewrite gerekmedi; toplam ~1.1MB). `index.html` head artık CDN yerine
  `assets/tabler/tabler-icons.min.css`'i kullanıyor. `build/www.js` `assets/`'i (ikon/splash PNG'leri
  hariç — 2026-07-25) `www/assets/`'e kopyalar. Cihaz offline'ken ikonlar bu yerel kopyadan gelir. smoke: 0 hata (resource yükleme hatası yok).
- **Splash/status-bar eklentileri ✅:** `@capacitor/splash-screen@^8` + `@capacitor/status-bar@^8`
  eklendi (`package.json` deps). `capacitor.config.ts`'e `plugins.SplashScreen` config (launchShowDuration
  1200, autoHide, backgroundColor #1F1F1D, spinner yok, fullscreen/immersive). `extras.js` boot'una
  `initNativeShell()` eklendi: **native platformda** (`Capacitor.isNativePlatform()` guard'lı, tarayıcı/smoke'ta
  sessizce atlanır) StatusBar.setStyle('DARK' = açık metin) + setOverlaysWebView(false) + (Android)
  setBackgroundColor(#1F1F1D) + SplashScreen.hide(). Web `#appSplash` zaten üstte olduğu için native→web geçiş sorunsuz.
  ⚠️ Native projeler (android/ios) henüz yok → `cap sync` yapılmadı; kullanıcı `npx cap add android` yapınca eklentiler otomatik alınır.

### ⬜ KALAN — kullanıcı (cihazda ince ayar)
- **Native status bar örtüşmesi:** safe-area padding + `initNativeShell()` eklendi ama cihazda oyunun
  kendi sahte statusbar'ı ile OS statusbar'ının ince ayarı (renk/overlay) çalışınca netleşecek.

<details><summary>(Tamamlanan) İLK İŞ — Mesajlaşma ekranını TARAYICIDA test et</summary>
1. `index.html`'i tarayıcıda aç (veya GitHub Pages), yeni oyun başlat.
2. Ana ekranda **💬 Mesajlar** tile'ının çıktığını gör; tıkla → sohbet listesi açılsın.
3. Bir kişiye tıkla → baloncuklu thread + geri (‹) butonu + quick-reply chip'leri çalışsın.
   Chip'e bas → sağda yeşil giden-baloncuk eklensin (kaydolsun, geri gelince kalsın).
4. Oyunda birkaç saat ilerle (davet spawn'ı için) → davet gelince:
   - Mesajlar tile'ında **yeşil okunmamış rozeti** çıksın.
   - İlgili kişinin thread'inde davet mesaj olarak görünsün + **Kabul/Reddet** çalışsın.
   - Ana ekran davet banner'ı da (#invites) hâlâ görünsün (ikisi senkron).
5. İmza hocası thread'inde "İmza iste" → signature modalı; oda arkadaşında tuvalet kağıdı akışı.
6. Sevgili varken thread + "Sevgili menüsü" butonu; koyu tema (dark) görünümü kontrol.
7. Tümü ✅ headless Chrome ile doğrulandı (chip-gönderme + dark dahil).
</details>

### Her adımda
- Değişiklik sonrası `node build/smoke.js` — oyun bozulmasın (0 hata).
- Her mantıklı checkpoint'te commit + push.

**Görev takibi:** Stage A ✅ · Stage B ✅ · **Stage C ✅** (Save/Load · Mesajlaşma · Çalış mini-oyunu · Başarım · Animasyonlu karne · Görevler scroll; Ayarlar ⏭️) · **Elden geçirme ✅** (bug/refaktör/içerik/denge/UX-ilk3; UX kalan 3 ⏭️) · **Stage D ⏳ BAŞLADI** (iskele+deps+cap init ✅ · offline font ✅ · splash/status-bar ✅ · **Görevler paneli mobil ✅** [SE opsiyonel ⏭️] · **gerçek app ikonu ✅** · **`codemagic.yaml` ✅**; **SIRADA: Codemagic UI kurulumu + ilk iOS build (kullanıcıda)**; `cap add android` yerelde kullanıcıda).
