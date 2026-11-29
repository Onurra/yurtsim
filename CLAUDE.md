# Yurt Simülatör — Proje Hafızası

Türk üniversite hayatı temalı yaşam simülasyonu. Vanilla JS + HTML/CSS (bundler yok),
Capacitor ile iOS/Android'e paketleniyor. Ayrıntılı iş geçmişi ve devir notları:
**`PROGRESS.md`** (her oturumda önce onu oku).

## Çalıştırma / test

- Oyun: `index.html`'i tarayıcıda aç (klasik `<script src>`; `file://` ile çalışır).
- Test: `npm run smoke` (= `node build/smoke.js`) — headless Chrome/CDP, **0 hata** beklenir.
  Chrome yolunu kendisi bulur (Windows varsayılanı, Linux'ta `/opt/pw-browsers/*`, `chromium`);
  gerekirse `CHROME=<yol>` ile ver. Ekran görüntüleri `build/shot-*.png` (git dışı).
- Mobil: `npm run build:www` (index.html + src/ + assets/ → `www/`), `npm run sync`.
  iOS derlemesi Codemagic'te (`codemagic.yaml`); ayrıntı README.

## Mimari

- `index.html`: kabuk (telefon çerçevesi, üst bar, modal iskeleti). Yükleme sırası önemli:
  `data → curriculum → state → engine → campus → life → schedule → misc → personal → ui →
  onboarding → menu → extras → career → ads`.
- **Klasik script'ler, ortak global kapsam.** Butonlar `onclick="globalFn()"` kullanır; ES module'e
  geçmek her şeyi kırar. Üst seviyede aynı isimli `const` iki dosyada olursa çalışma anında patlar —
  yeni sabit eklerken çakışma kontrolü yap. Sonra yüklenen modüllerin fonksiyonları önceki
  modüllerden yalnızca çalışma anında (ve gerekirse `typeof fn==='function'` korumasıyla) çağrılır.
- **Durum:** tek global `state` (`src/state.js`). UI `render()` ile string-template HTML'den yeniden
  çizilir; modallar `state.activeModal` (`openModal`/`closeModal`), haritası `personal.js` `renderModal`
  (`titles` + `renderers`). `render` iki kez sarmalanır: menu.js (`saveGame`) ve extras.js
  (`ensureExtState`, oyun sonu modalını zorlama, başarımlar, üst bar).
- **Kayıt:** `saveGame/loadGame` (menu.js, `SAVE_KEY='uni_sim_save_v1'`, `migrateSave`). `state`'teki
  her alan otomatik kaydolur. Yeni alanların varsayılanı `ensureExtState` / `ensureCareerState`'te.
- **Stil:** inline stil; renkler `C` paleti (`var(--tp)` vb. CSS token'larına köprülü) ve
  `var(--surface)` / `var(--bg-app)` / `var(--sky)`. Koyu tema `extras.js` (`state.theme`).
- **Dil:** Tüm UI metni Türkçe.

## Modüller

| Dosya | İçerik |
|---|---|
| `data.js` | `C` paleti, arkadaşlar, yemek/iş/kredi/eğlence verisi, takvim (`monthBoundaries`, gün 1 = 1 Eylül), `getJobs` (cinsiyet + bölüm işleri) |
| `curriculum.js` | `DEPTS` (bölüm tanımları), `CURRICULUM` (bölüm × yıl × dönem dersleri), `SLOT_TEMPLATE`, `buildSemesterCourses`, `makeCourse`, `findCurriculumEntry` |
| `state.js` | `state` + eski sabit yıl-1 dersleri (yalnız eski kayıt uyumluluğu için) |
| `engine.js` | `randomEvents`, `advance()`, **`processDayTransition()`** (tek gün-geçiş kaynağı), `msg()` |
| `screens/campus.js` | davet kabul/red (yarışma `winChance`), çalışma mini-oyunu, ulaşım (`goToKampus/goToYurt`), derse katılım, sınav (`doExam`), **GANO** (`recalculateGANO`, `coursePoints`, `examWeights`), dönem sonu (`checkSemesterEnd`) |
| `screens/onboarding.js` | karakter oluşturma (cinsiyet + **bölüm seçici**), `applyGenderProfile`, okul/rota/imzacı yardımcıları (bölüme delege eder) |
| `screens/extras.js` | hava/mevsim + dinamik gökyüzü, sağlık, fitness, gece çalışma, takvim olayları, bildirimler, kira döngüsü + oyun sonu (`gameOverReasons`), başarımlar, karne (`modalYearEndHtml`), app rozetleri, `onNewDay` |
| `screens/career.js` | bölüm yardımcıları, transkript + yıl sonu + alttan + mezuniyet/uzatma, yaz dönemi, kulüpler + CV, eve çıkma, Kampüs/Yaz/Mezuniyet modalları, bölüm/kulüp/ev olayları |
| `screens/*` (diğer) | life (çamaşır, oyun, arkadaş, sevgili, görevler), schedule (ders programı/sınav takvimi), misc (yemek, imza, eğlence), personal (sevgili, uyku, alışveriş, cüzdan, mesajlaşma), menu (kayıt, ayarlar, dev araçları) |
| `ads.js` | AdMob geçiş reklamı — yalnızca native'de |

## Oyun sistemleri (özet)

- **Zaman:** `advance(mins)` → 24 saat geçince `processDayTransition()` (devamsızlık, sınav, dönem sonu,
  harçlık `ALLOWANCE=7000`/30 gün, `onNewDay()`). `doSleep` ve sevgili tatili de bunu çağırır.
- **Bölümler** (`state.dept`): erkek → `blg` Bilgisayar Müh. (İTÜ Ayazağa) / `tip` Tıp (İstanbul Tıp, Çapa) /
  `huk` Hukuk (Bahçeşehir, Beşiktaş); kız → `huk` / `tip` / `end` Endüstri Müh. (İTÜ Maçka).
  Yurt cinsiyete bağlı (erkek Avcılar, kız Cevizlibağ). Bölüm; dersleri, okulu, rotayı (`getRoute`, süre
  25–105 dk), imzacıyı, özel ders konusunu, bölüm işlerini (`DEPTS[*].jobs`, `cv` puanlı), fest adını,
  sınav zorluğunu (`examMod`, `bilgiW`; hukukta vize/final %30/%70) ve devamsızlık sınırını belirler.
- **Yıllar:** Tıp 6 (4–5 klinik staj: tam gün 08–17; 6 intörnlük: `kind:'intern'`, lab gibi devamla
  notlanır, ayın 1'i `INTERN_PAY`), diğerleri 4 yıl. Güz biter gün 136, bahar biter gün 300.
- **Akademik (gerçekçi):** `state.transcript` (kod → son deneme, `points`). GANO birikimli. Bahar
  sonunda `finalizeYear()` → `evaluateYearEnd()` (`next` / `uzatma` / `graduate` / `dismissed`) → karne →
  yaz. FF ders ertesi yıl aynı dönemde `(alttan)` gelir (`makeRetakeCourse`, çakışmasız slot).
  Mezuniyet: FF yok + GANO ≥ 2.00 + mühendislikte 2 staj. Uzatma yılı: sadece alttan (+GANO<2 ise
  DD/DC) dersler; azami süre = program + 2 yıl. İlişik: 2. yıldan sonra GANO < 1.00 ya da 10+ açık FF.
  Lab/intörnlük GANO'ya girmez.
- **Yaz** (`state.semester==='yaz'`, gün 300–365): staj (20 iş günü, hafta içi 07–11 "Staja git",
  `state.staj`), yaz okulu (`state.summerCourses`, en fazla 2 FF ders, 2000₺, final 29–30 Temmuz,
  `yaz` sınav anahtarı), sezonluk iş (30 gün atlar), memleket. Gün 366'da `advanceToNextYear()`.
- **Kulüpler + CV:** `CLUBS` (genel + bölüm kulübü), en fazla 2, haftalık toplantı (kampüste), 8+
  toplantı = yönetim kurulu. `cvScore()` (staj/kulüp/yönetim/iş/yarışma/GANO) mezuniyet kariyer
  sonucunu (`DEPTS[*].careers`) belirler.
- **Konaklama:** 3. sınıftan itibaren eve çıkma (`state.housing='ev'`, `state.home`, kira + 600₺
  fatura, depozito). `isAtHome()` yurt ya da `Ev · <semt>`; `isAtYurt()` sadece yurt (KYK yemekhanesi).
  `getYurtName()` → `getHomeName()`.
- **Oyun sonu** (`state.gameOver`): `evicted` (kira), `dismissed`, `maxduration`, `graduated`
  (→ `graduation` modalı). Render sarmalı ilgili modalı kapatılamaz şekilde zorlar.
- Diğer: hava/mevsim, hastalık (`state.sick`), bildirimler (`pushNotif`), mesajlaşma (`state.chats`),
  başarımlar (`ACHIEVEMENTS`, kuyruklu toast), app rozetleri (`getAppBadge`).

## Geliştirme notları

- Değişiklikten sonra `npm run smoke` → `ERRORS = NONE` ve `career` satırını kontrol et.
- Ders objesi alanları: `code,name,type('ders'|'lab'),kind?,parentCode?,absent,max,credits,bilgi,
  guz|bahar|yaz + Vize|Final (+Note)`, `schedule:[{day,start,end,room}]`, `retake`, `finalized`.
- Aynı ders kodu birden fazla listede olabilir (yaz okulu kopyası) — kodla ararken dönemi/tarih
  alanını da kontrol et (`takeExamNow` örneği).
- Ders programı ekranı sadece Pzt–Cum gösterir; slotları hafta içine koy.
- Çalışma dalı: `claude/laughing-pascal-16yzz7`.
