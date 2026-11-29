/* curriculum.js — bölüm (fakülte) tanımları + yıl yıl müfredat + ders üreteci.
   data.js'ten SONRA, state.js'ten ÖNCE yüklenir. Buradaki her şey veri/saf fonksiyon;
   state'e yalnızca çalışma anında (fonksiyonlar çağrılınca) dokunulur.

   Bölüm id'leri: blg (Bilgisayar Müh.), tip (Tıp), huk (Hukuk), end (Endüstri Müh.)
   Erkek: blg / tip / huk · Kız: huk / tip / end (deptOptionsFor). */

const isWeekdayNow=()=>['Pzt','Sal','Çar','Per','Cum'].includes(state.dayName);

const DEPTS={
blg:{id:'blg',name:'Bilgisayar Mühendisliği',short:'BLG',emoji:'💻',color:'#3C3489',
  school:'İTÜ Bilgisayar Mühendisliği',uni:'İTÜ',campus:'İTÜ Ayazağa',campusShort:'Ayazağa',
  years:4,maxAbs:4,labMaxAbs:2,examMod:0,bilgiW:0.75,
  desc:'4 yıl · kod, lab ve proje · freelance fırsatı',
  fest:'BLG Fest',signer:{name:'Selçuk',dan:"'tan",a:"'a"},tutor:'Matematik özel ders',
  rooms:['D-301','D-105','D-201','D-204','D-205','D-302','D-104','D-106'],labRoom:'Lab',
  stajNeed:2,stajName:'Yazılım firması stajı (Maslak)',stajPay:450,
  gigNotif:'💻 Yeni freelance kodlama projesi çıktı · İş ara\'dan al',
  jobs:[
    {id:'freelance',name:'Freelance kodlama',type:'Skill · proje geldikçe',schedule:'Proje varsa',mins:180,pay:2500,energy:-30,cv:2,gate:()=>state.academic>=60&&state.freelanceGig,gateText:'Şu an uygun proje yok (ya da başarı <60) · sonra tekrar bak'},
    {id:'yazilim_pt',minYear:3,name:'Yazılım firmasında part-time stajyer',type:'Bölüm işi · 3. sınıf+',schedule:'Hafta içi 13-18',mins:300,pay:1300,energy:-30,cv:2,gate:()=>isWeekdayNow()&&state.hour>=12&&state.hour<15,gateText:'Hafta içi 12:00-15:00 arası başlanır'}
  ],
  careers:[
    {min:70,e:'🚀',t:'Büyük bir teknoloji şirketinde yazılım mühendisi',d:'Mülakatları uçurdun; yurtdışı ofisli bir teklif aldın.'},
    {min:45,e:'💻',t:'İstanbul\'da bir startup\'ta backend geliştirici',d:'Hızlı tempolu bir ekipte ilk tam zamanlı işin.'},
    {min:25,e:'🧑‍💻',t:'Yazılım firmasında junior geliştirici',d:'Mütevazı ama sağlam bir başlangıç.'},
    {min:0,e:'📚',t:'İş arıyorsun / yüksek lisansa hazırlanıyorsun',d:'CV biraz zayıf kaldı; önce kendini geliştireceksin.'}
  ]},
tip:{id:'tip',name:'Tıp',short:'TIP',emoji:'🩺',color:'#C9333B',
  school:'İstanbul Tıp Fakültesi',uni:'İstanbul Üniversitesi',campus:'Çapa',campusShort:'Çapa',
  years:6,maxAbs:3,labMaxAbs:1,examMod:-6,bilgiW:0.8,
  desc:'6 yıl · çok ders, sıkı devam · son yıl intörn',
  fest:'Tıp Bahar Şenliği',signer:{name:'Kaan',dan:"'dan",a:"'a"},tutor:'Biyoloji özel ders',
  rooms:['Amfi 1','Amfi 2','Amfi 3','D-12','D-14','Seminer'],labRoom:'Anatomi Lab',
  stajNeed:0,stajName:'Hastane gönüllü stajı (Çapa)',stajPay:0,
  gigNotif:null,
  jobs:[
    {id:'hastane_gonullu',name:'Hastanede gönüllü (danışma/refakat)',type:'Bölüm işi',schedule:'09-17',mins:240,pay:400,energy:-25,cv:1,gate:()=>state.hour>=9&&state.hour<15,gateText:'09:00-15:00 arası başlanır'},
    {id:'nobet_asist',minYear:4,name:'Özel hastanede nöbet asistanı',type:'Bölüm işi · 4. sınıf+',schedule:'Gece 20-08',mins:600,pay:2200,energy:-60,cv:2,gate:()=>state.hour>=19||state.hour<1,gateText:'Akşam 19:00 sonrası'}
  ],
  careers:[
    {min:70,e:'🫀',t:'TUS\'u ilk denemede kazandın · Kardiyoloji ihtisası',d:'Yılların emeği karşılığını buldu; asistanlığa başlıyorsun.'},
    {min:45,e:'🏥',t:'TUS\'ta Dahiliye ihtisası kazandın',d:'Büyük bir eğitim hastanesinde uzmanlık yolculuğun başlıyor.'},
    {min:25,e:'👨‍⚕️',t:'Mecburi hizmet · pratisyen hekim',d:'Anadolu\'da bir ilçe hastanesinde ilk görevine gidiyorsun.'},
    {min:0,e:'📖',t:'TUS\'a tekrar hazırlanıyorsun',d:'Bu sefer olmadı; bir yıl daha kitaplara gömüleceksin.'}
  ]},
huk:{id:'huk',name:'Hukuk',short:'HUK',emoji:'⚖️',color:'#7A4B11',
  school:'Bahçeşehir Üniversitesi Hukuk Fakültesi',uni:'Bahçeşehir Üniversitesi',campus:'Beşiktaş',campusShort:'Beşiktaş',
  years:4,maxAbs:6,labMaxAbs:2,examMod:-3,bilgiW:0.85,
  desc:'4 yıl · ezber, ağır sınavlar · devam esnek',
  fest:'Hukuk Kurultayı',signer:{name:'Deniz',dan:"'den",a:"'e"},tutor:'Türkçe özel ders',
  rooms:['Amfi 1','Amfi 2','D-104','D-105','D-202','D-203'],labRoom:'Duruşma Salonu',
  stajNeed:0,stajName:'Avukatlık bürosu stajı (Şişli)',stajPay:250,
  gigNotif:null,
  jobs:[
    {id:'buro_katip',name:'Avukatlık bürosunda katip',type:'Bölüm işi',schedule:'Hafta içi 13-18',mins:300,pay:900,energy:-25,cv:1,gate:()=>isWeekdayNow()&&state.hour>=12&&state.hour<15,gateText:'Hafta içi 12:00-15:00 arası başlanır'},
    {id:'hukuk_arastirma',minYear:3,name:'Hukuk araştırma asistanı (içtihat tarama)',type:'Bölüm işi · 3. sınıf+',schedule:'Esnek',mins:180,pay:1100,energy:-20,cv:2,gate:()=>state.academic>=50,gateText:'Başarı ≥50 gerekli'}
  ],
  careers:[
    {min:70,e:'⚖️',t:'Hâkim-savcı adaylığı sınavını kazandın',d:'Cübbeni giyeceğin günler yakın.'},
    {min:45,e:'🏛️',t:'Köklü bir hukuk bürosunda avukat',d:'Stajını bitirip ruhsatını aldın; ilk müvekkillerin seni bekliyor.'},
    {min:25,e:'📜',t:'Avukatlık stajına başladın',d:'Adliye koridorlarında yeni bir dönem.'},
    {min:0,e:'📚',t:'KPSS\'ye hazırlanıyorsun',d:'Önce sağlam bir kadro hedefliyorsun.'}
  ]},
end:{id:'end',name:'Endüstri Mühendisliği',short:'END',emoji:'📊',color:'#1D9E75',
  school:'İTÜ Endüstri Mühendisliği',uni:'İTÜ',campus:'İTÜ Maçka',campusShort:'Maçka',
  years:4,maxAbs:4,labMaxAbs:2,examMod:0,bilgiW:0.75,
  desc:'4 yıl · optimizasyon, proje, fabrika stajı',
  fest:'IE Günleri',signer:{name:'Berk',dan:"'ten",a:"'e"},tutor:'Matematik özel ders',
  rooms:['M-201','M-203','M-305','M-307','M-101','M-102'],labRoom:'Lab',
  stajNeed:2,stajName:'Otomotiv fabrikası stajı (Gebze)',stajPay:400,
  gigNotif:'📊 Yeni veri analizi projesi çıktı · İş ara\'dan al',
  jobs:[
    {id:'fabrika_pt',name:'Fabrikada üretim planlama asistanı',type:'Bölüm işi · hafta sonu',schedule:'Cmt 09-17',mins:420,pay:1300,energy:-40,cv:2,gate:()=>state.dayName==='Cmt'&&state.hour>=8&&state.hour<11,gateText:'Cumartesi 08:00-11:00 arası başlanır'},
    {id:'veri_freelance',name:'Excel/veri analizi freelance',type:'Skill · proje geldikçe',schedule:'Proje varsa',mins:180,pay:1800,energy:-25,cv:2,gate:()=>state.academic>=55&&state.freelanceGig,gateText:'Şu an uygun proje yok (ya da başarı <55) · sonra tekrar bak'}
  ],
  careers:[
    {min:70,e:'📈',t:'Uluslararası danışmanlık firmasında analist',d:'Vaka mülakatlarını geçtin; ilk projen bir Avrupa ofisinde.'},
    {min:45,e:'🏭',t:'Otomotiv devinde üretim planlama mühendisi',d:'Stajını yaptığın fabrika seni kadroya aldı.'},
    {min:25,e:'📦',t:'Lojistik firmasında süreç mühendisi',d:'Depolar, rotalar, Excel tabloları… işin içindesin.'},
    {min:0,e:'📚',t:'İş arıyorsun / MBA düşünüyorsun',d:'CV biraz zayıf kaldı; önce kendini geliştireceksin.'}
  ]}
};
function deptOptionsFor(gender){return gender==='kız'?['huk','tip','end']:['blg','tip','huk']}

/* ── Müfredat ──────────────────────────────────────────────────────
   Satır biçimi: [kod, ad, kredi, seçenekler?]
     {lab:'EBEVEYN'}            → lab (devamsızlıkla notlanır, bilgiyi ebeveyn derse yazar)
     {days:['Pzt','Sal']}        → tam gün klinik staj (08-17), vize/final var
     {days:[...], intern:true}   → intörnlük rotasyonu (lab gibi devamla notlanır)
   Yıl-1 BLG ve HUK listeleri eski sabit derslerle (kod/ad/kredi/sıra) birebir aynı. */
const CURRICULUM={
blg:{
1:{guz:[['MTH101','Matematik I',4],['ATA111','Atatürk İlk. ve İnk. Tarihi I',2],['PHY101','Fizik I',4],['PHY101L','Fizik I lab',1,{lab:'PHY101'}],['CSE101','Bilgisayar Programlama I',4],['CSE101L','Bil. Programlama I lab',1,{lab:'CSE101'}],['COE101','Bilgisayar Mühendisliğine Giriş',3],['ENG151','Akademik İngilizce I',3],['TRD111','Türk Dili I',2]],
   bahar:[['MTH102','Matematik II',4],['ATA112','Atatürk İlk. ve İnk. Tarihi II',2],['PHY102','Fizik II',4],['PHY102L','Fizik II lab',1,{lab:'PHY102'}],['CSE102','Bilgisayar Programlama II',4],['CSE102L','Bil. Programlama II lab',1,{lab:'CSE102'}],['COE104','Mühendislik Tarihi',3],['ENG152','Akademik İngilizce II',3],['TRD112','Türk Dili II',2],['CPL102','Kariyer Planlama',2]]},
2:{guz:[['BLG201','Veri Yapıları',4],['BLG201L','Veri Yapıları lab',1,{lab:'BLG201'}],['MAT201','Diferansiyel Denklemler',3],['BLG211','Ayrık Matematik',3],['BLG221','Lojik Devre Tasarımı',3],['BLG221L','Lojik Devreler lab',1,{lab:'BLG221'}],['EKO201','İktisada Giriş',3],['ENG201','Teknik İngilizce',2]],
   bahar:[['BLG202','Algoritma Analizi',4],['BLG212','Nesneye Yönelik Programlama',4],['BLG212L','Nesneye Yönelik Prog. lab',1,{lab:'BLG212'}],['MAT202','Lineer Cebir',3],['BLG222','Bilgisayar Mimarisi',3],['IST202','Olasılık ve İstatistik',3],['BLG232','Sayısal Analiz',3]]},
3:{guz:[['BLG301','İşletim Sistemleri',4],['BLG301L','İşletim Sistemleri lab',1,{lab:'BLG301'}],['BLG311','Veritabanı Sistemleri',4],['BLG321','Bilgisayar Ağları',3],['BLG331','Biçimsel Diller ve Otomatlar',3],['BLG341','Yazılım Mühendisliği',3],['SEC301','Seçmeli: Mobil Uygulama Geliştirme',3]],
   bahar:[['BLG302','Derleyici Tasarımı',3],['BLG312','Yapay Zekâya Giriş',4],['BLG322','Bilgisayar Grafiği',3],['BLG332','Web Programlama',3],['BLG332L','Web Programlama lab',1,{lab:'BLG332'}],['BLG342','Bilgi Güvenliği',3],['SEC302','Seçmeli: Oyun Programlama',3]]},
4:{guz:[['BLG401','Bitirme Projesi I',4],['BLG411','Makine Öğrenmesi',4],['BLG421','Dağıtık Sistemler',3],['BLG431','Bulut Bilişim',3],['SEC401','Seçmeli: Görüntü İşleme',3],['ISL401','Girişimcilik',2]],
   bahar:[['BLG402','Bitirme Projesi II',6],['BLG412','Derin Öğrenme',3],['BLG422','Paralel Programlama',3],['SEC402','Seçmeli: Blokzincir Teknolojileri',3],['HUK402','Bilişim Hukuku',2]]}
},
huk:{
1:{guz:[['HUK101','Anayasa Hukukunun Genel Esasları',4],['ATA101','Atatürk İlk. ve İnk. Tarihi I',2],['HUK111','Hukuk Felsefesi (Seçmeli)',2],['HUK105','Roma Hukuku I',2],['HUK103','Medeni Hukuka Giriş ve Kişiler Hukuku',4],['HUK107','Hukuk Başlangıcı',3],['HUK109','Kariyer Planlama',1],['TRD101','Türk Dili I',2],['HUK113','Hukuk Sosyolojisi (Seçmeli)',2]],
   bahar:[['HUK102','Türk Anayasa Hukuku',4],['ATA102','Atatürk İlk. ve İnk. Tarihi II',2],['HUK110','Mantık (Seçmeli)',3],['HUK106','Roma Hukuku II',2],['HUK104','Aile Hukuku',4],['HUK108','İktisada Giriş',3],['TRD102','Türk Dili II',2],['HUK112','Hukuk Tarihi (Seçmeli)',2]]},
2:{guz:[['HUK201','Borçlar Hukuku Genel Hükümler I',4],['HUK203','Ceza Hukuku Genel Hükümler I',4],['HUK205','İdare Hukuku I',4],['HUK207','Eşya Hukuku I',3],['HUK209','Uluslararası Hukuk I',2],['HUK211','İnsan Hakları Hukuku (Seçmeli)',2]],
   bahar:[['HUK202','Borçlar Hukuku Genel Hükümler II',4],['HUK204','Ceza Hukuku Genel Hükümler II',4],['HUK206','İdare Hukuku II',4],['HUK208','Eşya Hukuku II',3],['HUK210','Uluslararası Hukuk II',2],['HUK212','Kamu Maliyesi',2]]},
3:{guz:[['HUK301','Borçlar Hukuku Özel Hükümler',4],['HUK303','Ceza Hukuku Özel Hükümler',4],['HUK305','Ticaret Hukuku I',4],['HUK307','İdari Yargılama Hukuku',3],['HUK309','Medeni Usul Hukuku I',3],['HUK311','Vergi Hukuku (Seçmeli)',2]],
   bahar:[['HUK302','İş Hukuku',4],['HUK304','Ceza Muhakemesi Hukuku',4],['HUK306','Ticaret Hukuku II (Şirketler)',4],['HUK308','Medeni Usul Hukuku II',3],['HUK310','Sosyal Güvenlik Hukuku',2],['HUK312','Bilişim Hukuku (Seçmeli)',2]]},
4:{guz:[['HUK401','Miras Hukuku',4],['HUK403','İcra ve İflas Hukuku I',4],['HUK405','Kıymetli Evrak Hukuku',3],['HUK407','Milletlerarası Özel Hukuk',3],['HUK409','Avukatlık Hukuku (Seçmeli)',2],['HUK411','Moot Court Uygulaması',2]],
   bahar:[['HUK402','İcra ve İflas Hukuku II',4],['HUK404','Deniz Ticareti ve Sigorta Hukuku',3],['HUK406','Hukuk Felsefesi ve Sosyolojisi',3],['HUK408','Rekabet Hukuku (Seçmeli)',2],['HUK410','Tahkim (Seçmeli)',2],['HUK412','Bitirme Semineri',2]]}
},
end:{
1:{guz:[['MAT103','Matematik I',4],['FIZ101','Fizik I',4],['FIZ101L','Fizik I lab',1,{lab:'FIZ101'}],['KIM101','Genel Kimya',3],['END101','Endüstri Mühendisliğine Giriş',3],['BIL101','Bilgisayar Programlama',3],['ENG151','Akademik İngilizce I',3],['ATA111','Atatürk İlk. ve İnk. Tarihi I',2],['TRD111','Türk Dili I',2]],
   bahar:[['MAT104','Matematik II',4],['FIZ102','Fizik II',4],['FIZ102L','Fizik II lab',1,{lab:'FIZ102'}],['MAT112','Lineer Cebir',3],['END102','Teknik Resim',3],['END102L','Teknik Resim lab',1,{lab:'END102'}],['ENG152','Akademik İngilizce II',3],['ATA112','Atatürk İlk. ve İnk. Tarihi II',2],['TRD112','Türk Dili II',2]]},
2:{guz:[['END201','Olasılık',3],['END211','Yöneylem Araştırması I',4],['END221','İmalat İşlemleri',3],['END221L','İmalat İşlemleri lab',1,{lab:'END221'}],['EKO201','Mühendislik Ekonomisi',3],['END231','Malzeme Bilgisi',3],['END241','Statik ve Mukavemet',3]],
   bahar:[['END202','İstatistik',3],['END212','Yöneylem Araştırması II',4],['END222','İş Etüdü ve Ergonomi',3],['END222L','Ergonomi lab',1,{lab:'END222'}],['END232','Maliyet Muhasebesi',3],['END242','Veritabanı Yönetimi',3]]},
3:{guz:[['END301','Üretim Planlama ve Kontrol',4],['END311','Benzetim (Simülasyon)',4],['END311L','Benzetim lab',1,{lab:'END311'}],['END321','Kalite Kontrol',3],['END331','Stokastik Modeller',3],['END341','Tesis Planlama',3]],
   bahar:[['END302','Tedarik Zinciri Yönetimi',4],['END312','Sistem Analizi ve Tasarımı',3],['END322','Proje Yönetimi',3],['END332','Karar Analizi',3],['END342','Optimizasyon Yazılımları',3],['END342L','Optimizasyon Yazılımları lab',1,{lab:'END342'}]]},
4:{guz:[['END401','Bitirme Projesi I',4],['END411','Lojistik Sistemleri',3],['END421','Veri Madenciliği',3],['END431','Finans Mühendisliği (Seçmeli)',3],['END441','Yalın Üretim (Seçmeli)',3],['ISL401','Girişimcilik',2]],
   bahar:[['END402','Bitirme Projesi II',6],['END412','Hizmet Sistemleri',3],['END422','Çok Kriterli Karar Verme (Seçmeli)',3],['END432','İnsan Kaynakları Yönetimi',2],['HUK402','İş Hukuku',2]]}
},
tip:{
1:{guz:[['TIP101','Tıbbi Biyoloji ve Genetik',5],['TIP103','Tıbbi Biyokimya I',4],['TIP105','Anatomi I',5],['TIP105L','Anatomi lab (kadavra)',1,{lab:'TIP105'}],['TIP107','Histoloji ve Embriyoloji I',3],['TIP107L','Histoloji lab',1,{lab:'TIP107'}],['TIP109','Biyofizik',3],['TIP111','Tıp Tarihi ve Etik',2],['ATA101','Atatürk İlk. ve İnk. Tarihi I',2],['TRD101','Türk Dili I',2]],
   bahar:[['TIP102','Tıbbi Biyokimya II',4],['TIP104','Anatomi II',5],['TIP104L','Anatomi lab II',1,{lab:'TIP104'}],['TIP106','Fizyoloji I',5],['TIP108','Histoloji ve Embriyoloji II',3],['TIP110','Davranış Bilimleri',2],['TIP112','Mesleksel Beceri I',2],['ENG152','Tıbbi İngilizce',2],['ATA102','Atatürk İlk. ve İnk. Tarihi II',2],['TRD102','Türk Dili II',2]]},
2:{guz:[['TIP201','Fizyoloji II',5],['TIP201L','Fizyoloji lab',1,{lab:'TIP201'}],['TIP203','Nöroanatomi',4],['TIP205','Tıbbi Mikrobiyoloji I',4],['TIP205L','Mikrobiyoloji lab',1,{lab:'TIP205'}],['TIP207','İmmünoloji',3],['TIP209','Biyoistatistik',2],['TIP211','Mesleksel Beceri II',2]],
   bahar:[['TIP202','Fizyoloji III',4],['TIP204','Tıbbi Mikrobiyoloji II',4],['TIP206','Genel Patoloji',4],['TIP206L','Patoloji lab',1,{lab:'TIP206'}],['TIP208','Tıbbi Farmakolojiye Giriş',3],['TIP210','Halk Sağlığına Giriş',2],['TIP212','Tıbbi Genetik',3]]},
3:{guz:[['TIP301','Sistem Patolojisi I',5],['TIP303','Farmakoloji I',4],['TIP305','Kardiyovasküler Sistem Kurulu',5],['TIP307','Solunum Sistemi Kurulu',4],['TIP309','Klinik Beceri (Fizik Muayene)',2],['TIP309L','Klinik Beceri lab',1,{lab:'TIP309'}]],
   bahar:[['TIP302','Sistem Patolojisi II',5],['TIP304','Farmakoloji II',4],['TIP306','Sindirim Sistemi Kurulu',4],['TIP308','Nöroloji ve Psikiyatri Kurulu',4],['TIP310','Endokrin ve Üriner Sistem Kurulu',4],['TIP312','Adli Tıp',2]]},
4:{guz:[['TIP401','Dahiliye Stajı',8,{days:['Pzt','Sal']}],['TIP403','Genel Cerrahi Stajı',8,{days:['Çar','Per']}],['TIP405','Radyoloji Stajı',3,{days:['Cum']}]],
   bahar:[['TIP402','Pediatri Stajı',8,{days:['Pzt','Sal']}],['TIP404','Kadın Hastalıkları ve Doğum Stajı',8,{days:['Çar','Per']}],['TIP406','Halk Sağlığı Stajı',3,{days:['Cum']}]]},
5:{guz:[['TIP501','Nöroloji Stajı',4,{days:['Pzt']}],['TIP503','Psikiyatri Stajı',4,{days:['Sal']}],['TIP505','Kardiyoloji Stajı',4,{days:['Çar']}],['TIP507','Ortopedi Stajı',4,{days:['Per']}],['TIP509','Dermatoloji Stajı',3,{days:['Cum']}]],
   bahar:[['TIP502','Kulak Burun Boğaz Stajı',4,{days:['Pzt']}],['TIP504','Göz Hastalıkları Stajı',4,{days:['Sal']}],['TIP506','Üroloji Stajı',4,{days:['Çar']}],['TIP508','Anesteziyoloji Stajı',4,{days:['Per']}],['TIP510','Enfeksiyon Hastalıkları Stajı',3,{days:['Cum']}]]},
6:{guz:[['TIP601','Dahiliye İntörnlüğü',6,{days:['Pzt','Sal'],intern:true}],['TIP603','Acil Tıp İntörnlüğü',6,{days:['Çar','Per'],intern:true}],['TIP605','Kırsal Hekimlik İntörnlüğü',3,{days:['Cum'],intern:true}]],
   bahar:[['TIP602','Pediatri İntörnlüğü',6,{days:['Pzt','Sal'],intern:true}],['TIP604','Genel Cerrahi İntörnlüğü',6,{days:['Çar','Per'],intern:true}],['TIP606','Kadın Doğum İntörnlüğü',3,{days:['Cum'],intern:true}]]}
}
};

/* Haftalık ders slotları. İlk 10'u eski programla aynı sırada (yıl-1 BLG birebir
   aynı saatlere düşer); son 5'i akşam (alttan derslerin çakışmasız yerleşmesi için).
   Ders programı ekranı yalnızca Pzt–Cum gösterdiği için Cmt/Paz slotu yok. */
const SLOT_TEMPLATE=[
{day:'Pzt',start:9,end:12},{day:'Pzt',start:13,end:15},
{day:'Sal',start:9,end:12},{day:'Sal',start:13,end:15},
{day:'Çar',start:9,end:12},{day:'Çar',start:13,end:16},
{day:'Per',start:9,end:12},{day:'Per',start:13,end:15},
{day:'Cum',start:9,end:11},{day:'Cum',start:13,end:15},
{day:'Pzt',start:16,end:18},{day:'Sal',start:16,end:18},{day:'Çar',start:16,end:18},{day:'Per',start:16,end:18},{day:'Cum',start:16,end:18}
];
function slotsOverlap(a,b){return a.day===b.day&&a.start<b.end&&b.start<a.end}
function pickFreeSlot(taken,startIdx){
for(let k=0;k<SLOT_TEMPLATE.length;k++){const i=(startIdx+k)%SLOT_TEMPLATE.length;const s=SLOT_TEMPLATE[i];if(!taken.some(t=>slotsOverlap(t,s)))return Object.assign({i:i},s)}
const i=startIdx%SLOT_TEMPLATE.length;return Object.assign({i:i},SLOT_TEMPLATE[i]); // hepsi doluysa çakışmayı kabul et
}
function examDatesFor(sem,i){
if(sem==='guz')return{vize:{month:11,day:15+(i%14)},final:{month:1,day:3+(i%11)}};   // final ≤ 13 Ocak (güz 136. günde biter)
return{vize:{month:4,day:18+(i%12)},final:{month:6,day:13+(i%14)}};                     // final ≤ 26 Haziran (bahar 300. günde biter)
}
// Tek bir müfredat satırından ders objesi üretir. taken: bu dönemde dolu slotlar (mutasyona uğrar).
function makeCourse(dept,e,sem,taken,examIdx){
const D=DEPTS[dept]||DEPTS.blg;
const code=e[0],name=e[1],credits=e[2],o=e[3]||{};
const isLab=!!(o.lab||o.intern);
const c={code:code,name:name,type:isLab?'lab':'ders',absent:0,max:o.intern?4:(isLab?D.labMaxAbs:D.maxAbs),credits:credits,bilgi:0,
guzVize:null,guzFinal:null,baharVize:null,baharFinal:null,guzVizeNote:null,guzFinalNote:null,baharVizeNote:null,baharFinalNote:null,schedule:[]};
if(o.lab)c.parentCode=o.lab;
if(o.intern)c.kind='intern';
if(o.days){c.schedule=o.days.map(d=>({day:d,start:8,end:17,room:o.intern?'Hastane':'Klinik'}))}
else{const s=pickFreeSlot(taken,taken.length);c.schedule=[{day:s.day,start:s.start,end:s.end,room:isLab?(D.labRoom+'-'+(1+(s.i%3))):D.rooms[s.i%D.rooms.length]}]}
c.schedule.forEach(s=>taken.push(s));
if(!isLab){const d=examDatesFor(sem,examIdx);c[sem+'Vize']=d.vize;c[sem+'Final']=d.final}
return c;
}
function buildSemesterCourses(dept,year,sem){
const list=((CURRICULUM[dept]||{})[year]||{})[sem]||[];
const taken=[];let ex=0;
return list.map(e=>{const isLab=!!(e[3]&&(e[3].lab||e[3].intern));const c=makeCourse(dept,e,sem,taken,ex);if(!isLab)ex++;return c});
}
// Bir dersin müfredattaki yerini bulur (alttan ders yeniden üretmek için).
function findCurriculumEntry(dept,code){
const cur=CURRICULUM[dept]||{};
for(const y of Object.keys(cur)){for(const sem of ['guz','bahar']){const e=(cur[y][sem]||[]).find(x=>x[0]===code);if(e)return{entry:e,year:+y,sem:sem}}}
return null;
}
