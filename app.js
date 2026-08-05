'use strict';

/* =========================================
   MOON RESTAURANT – app.js
   ========================================= */

const WHATSAPP_NUMBER = '994559406018';

/* ─── Navigation State ─── */
let currentView = 'home';
let viewHistory = [];
let savedScrollPositions = {};
let currentModalItem = null;
let currentVacancy = null;

/* ─── Cart State ─── */
let cart = [];

/* ─── Menu Data ─── */
const menuData = [
  {
    id: 'breakfast',
    title: 'Səhər Yeməyi',
    emoji: '🍳',
    image: 'images/menu-breakfast.jpg',
    items: [
      { id: 'sb1', name: 'Blinçik kəsmikli', desc: '2 ədəd, kəsmikli blini', price: 4, img: 'images/menu-breakfast.jpg' },
      { id: 'sb2', name: 'Qaynadılmış yumurta', desc: '2 ədəd, qaynadılmış yumurta', price: 2, img: 'images/menu-breakfast.jpg' },
      { id: 'sb3', name: 'Qrenki', desc: '3 ədəd, fransız tostu', price: 3, img: 'images/menu-breakfast.jpg' },
      { id: 'sb4', name: 'Pankek', desc: '3 ədəd, şirin pancake', price: 5, img: 'images/menu-breakfast.jpg' },
      { id: 'sb5', name: 'Siqara börəyi', desc: '3 ədəd, xəmirli siqara böreyi', price: 3, img: 'images/menu-breakfast.jpg' },
      { id: 'sb6', name: 'Əncir mürəbbəsi', desc: 'Ənənəvi əncir mürəbbəsi', price: 2, img: 'images/menu-breakfast.jpg' },
    ]
  },
  {
    id: 'hot-breakfast',
    title: 'İsti Səhər Yeməkləri',
    emoji: '🍳',
    image: 'images/menu-hot-breakfast.jpg',
    items: [
      { id: 'hb1', name: 'Kükü', desc: 'Ənənəvi Azərbaycan kükü yumurtası', price: 5, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'hb2', name: 'Qlazok', desc: '2 ədəd, gözlü yumurta', price: 2, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'hb3', name: 'Sosis yumurta', desc: '2 ədəd, sosisli yumurta', price: 4, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'hb4', name: 'Sucuqla yumurta', desc: 'Sucuqlu yumurta', price: 6, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'hb5', name: 'Omlet', desc: 'Klassik yumurta omleti', price: 4, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'hb6', name: 'Çılbır', desc: 'Yoğurtlu qaynadılmış yumurta, yağ, dərəotu', price: 6, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'hb7', name: 'Waffle balı, kərə yağı, nutella ilə', desc: 'Belçika waffeli, bal, kərə yağı, nutella', price: 30, img: 'images/menu-hot-breakfast.jpg' },
    ]
  },
  {
    id: 'cold-app',
    title: 'Soyuq Qəlyanaltılar',
    emoji: '🫙',
    image: 'images/menu-cold-appetizers.jpg',
    items: [
      { id: 'ca1', name: 'Limon', desc: 'Kəsilmiş limon', price: 2, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca2', name: 'Göyərti çeşidi', desc: 'Qarışıq təzə göyərti seçkisi', price: 3, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca3', name: 'Siyənək balığı kartof ilə', desc: 'Kartoflu siyənək balığı', price: 12, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca4', name: 'Mal dili xardal ilə', desc: '5 dilim, xardal sousu ilə mal dili', price: 8, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca5', name: 'Pastırma', desc: 'Ənənəvi qurudulmuş pastırma dilimləri', price: 10, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca6', name: 'Xiyar', desc: 'Kəsilmiş təzə xiyar', price: 2, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca7', name: 'Pendir lavaşi (sadə/pendirli)', desc: 'Sadə və ya pendirli lavaş', price: 4, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'ca8', name: 'Zeytun (yaşıl/qara)', desc: 'Yaşıl və ya qara zeytun çeşidi', price: 3, img: 'images/menu-cold-appetizers.jpg' },
    ]
  },
  {
    id: 'mezeler',
    title: 'Məzələr',
    emoji: '🫕',
    image: 'images/menu-mezeler.jpg',
    items: [
      { id: 'mz1', name: 'Süzmə', desc: 'Ənənəvi süzmə pendiri, dərəotu ilə', price: 3, img: 'images/menu-mezeler.jpg' },
      { id: 'mz2', name: 'Şor', desc: 'Local kəsmik pendiri (cottage cheese)', price: 3, img: 'images/menu-mezeler.jpg' },
      { id: 'mz3', name: 'Babaqanuş', desc: 'Badımcan, tahin, sarımsaq, limon', price: 6, img: 'images/menu-mezeler.jpg' },
      { id: 'mz4', name: 'Humus', desc: 'Noxud, zeytun yağı, limon şirəsi, paprika, tahin', price: 6, img: 'images/menu-mezeler.jpg' },
      { id: 'mz5', name: 'Cacıq', desc: 'Xiyar, yoğurt, sarımsaq, dərəotu', price: 5, img: 'images/menu-mezeler.jpg' },
      { id: 'mz6', name: 'Tomat Salxımı Salatı', desc: 'Pomidor, soğan, bibər, tomat pastası, zeytun yağı', price: 6, img: 'images/menu-salads.jpg' },
    ]
  },
  {
    id: 'salads',
    title: 'Salatlar',
    emoji: '🥗',
    image: 'images/menu-salads.jpg',
    items: [
      { id: 'sl1', name: 'Mal dili salatı', desc: 'Mal dili, bibər, mayonez', price: 11, img: 'images/menu-salads.jpg' },
      { id: 'sl2', name: 'Gürcü təzə salatı', desc: 'Pomidor, narşarab, qoz, qırmızı soğan, zeytun yağı', price: 8, img: 'images/menu-salads.jpg' },
      { id: 'sl3', name: 'Sezar salatı krevet ilə', desc: 'Kahı, parmezan, pomidor, krevet, sezar sousu', price: 12, img: 'images/menu-salads.jpg' },
      { id: 'sl4', name: 'Sezar salatı toyuq ilə', desc: 'Kahı, parmezan, pomidor, toyuq, sezar sousu', price: 10, img: 'images/menu-salads.jpg' },
      { id: 'sl5', name: 'Çoban salatı', desc: 'Xiyar, pomidor, bibər, soğan, zeytun yağı', price: 6, img: 'images/menu-salads.jpg' },
      { id: 'sl6', name: 'Reyhan salatı', desc: 'Dəm süzmə, reyhan, humus, cacıq ilə', price: 12, img: 'images/menu-salads.jpg' },
    ]
  },
  {
    id: 'soups',
    title: 'Şorbalar',
    emoji: '🍲',
    image: 'images/menu-soups.jpg',
    items: [
      { id: 'sp1', name: 'Küftə Bozbaş', desc: 'Dana əti, kartof, ət bulyonu', price: 8, img: 'images/menu-soups.jpg' },
      { id: 'sp2', name: 'Borş', desc: 'Ağ kələm, dana əti, kartof, tomat pastası', price: 7, img: 'images/menu-soups.jpg' },
      { id: 'sp3', name: 'Quzu Maça Buğlaması', desc: 'Quzu maça, soğan, ət bulyonu, duz', price: 14, img: 'images/menu-soups.jpg' },
      { id: 'sp4', name: 'Piti', desc: 'Quzu əti, noxud, zəfəran, şabalıd, alça', price: 11, img: 'images/menu-soups.jpg' },
      { id: 'sp5', name: 'Dovğa', desc: 'Yoğurt, düyü, göyərti, dərəotu şorbası', price: 6, img: 'images/menu-soups.jpg' },
      { id: 'sp6', name: 'Turşu şorbası', desc: 'Pomidor, turşu çeşidi, dana əti', price: 6, img: 'images/menu-soups.jpg' },
    ]
  },
  {
    id: 'fish',
    title: 'Balıqlar',
    emoji: '🐟',
    image: 'images/menu-hero.jpg',
    items: [
      { id: 'fi1', name: 'Nərə balığı', desc: 'Buxarda bişirilmiş nərə balığı, limon, göyərti', price: 35, img: 'images/menu-hero.jpg' },
      { id: 'fi2', name: 'Siyənək balığı', desc: 'Kartof ilə siyənək balığı', price: 18, img: 'images/menu-cold-appetizers.jpg' },
      { id: 'fi3', name: 'Qızardılmış balıq', desc: 'Limon sousu ilə qızardılmış balıq', price: 22, img: 'images/menu-hero.jpg' },
      { id: 'fi4', name: 'Balıq şiş', desc: 'Soğan, limon, göyərti ilə balıq kabab', price: 28, img: 'images/menu-hero.jpg' },
    ]
  },
  {
    id: 'mains',
    title: 'İsti Yeməklər',
    emoji: '🥩',
    image: 'images/menu-hero.jpg',
    items: [
      { id: 'mn1', name: 'Lülə kabab', desc: 'Dana qiyməsi, soğan, göyərti, lavaş ilə', price: 16, img: 'images/menu-hero.jpg' },
      { id: 'mn2', name: 'Tava kabab', desc: 'Tavada bişirilmiş kabab, soğan, pomidor', price: 18, img: 'images/menu-hero.jpg' },
      { id: 'mn3', name: 'Dolma', desc: 'Üzüm yarpaqlı ət dolması, yoğurt ilə', price: 14, img: 'images/menu-hero.jpg' },
      { id: 'mn4', name: 'Çığırtma', desc: 'Toyuq, yumurta, qatıq, soğan', price: 15, img: 'images/menu-hot-breakfast.jpg' },
      { id: 'mn5', name: 'Plov (adi)', desc: 'Azərbaycan ənənəvi plovu, qazıma, qazmaq ilə', price: 12, img: 'images/menu-hero.jpg' },
      { id: 'mn6', name: 'Plov (ətli)', desc: 'Ətli Azərbaycan plovu, xurma, kişmiş ilə', price: 18, img: 'images/menu-hero.jpg' },
      { id: 'mn7', name: 'Quzu budu', desc: 'Fırında bişirilmiş quzu budu, kartof, göyərti', price: 32, img: 'images/menu-hero.jpg' },
      { id: 'mn8', name: 'Hamburger', desc: 'Dana əti kotleti, pendir, pomidor, kahı, sous', price: 14, img: 'images/menu-hero.jpg' },
    ]
  },
  {
    id: 'drinks',
    title: 'İçkilər',
    emoji: '🍵',
    image: 'images/gallery1.jpg',
    items: [
      { id: 'dr1', name: 'Azərbaycan çayı', desc: 'Ənənəvi Azərbaycan siyah çayı, qənd ilə', price: 2, img: 'images/gallery1.jpg' },
      { id: 'dr2', name: 'Türk qəhvəsi', desc: 'Ənənəvi türk qəhvəsi', price: 4, img: 'images/gallery1.jpg' },
      { id: 'dr3', name: 'Espresso', desc: 'İtalyan espresso', price: 3, img: 'images/gallery1.jpg' },
      { id: 'dr4', name: 'Kapuçino', desc: 'Kapuçino qəhvəsi, süd köpüyü', price: 5, img: 'images/gallery1.jpg' },
      { id: 'dr5', name: 'Latte', desc: 'Sütlü qəhvə latesi', price: 5, img: 'images/gallery1.jpg' },
      { id: 'dr6', name: 'Ayran', desc: 'Təzə hazırlanmış ayran', price: 3, img: 'images/gallery1.jpg' },
      { id: 'dr7', name: 'Limonad', desc: 'Ev limonadı – limon, nane, şəkər', price: 4, img: 'images/gallery1.jpg' },
      { id: 'dr8', name: 'Təbii şirə', desc: 'Narıncı, alma, nar şirəsi', price: 5, img: 'images/gallery1.jpg' },
    ]
  },
  {
    id: 'desserts',
    title: 'Şirniyyat',
    emoji: '🍮',
    image: 'images/menu-breakfast.jpg',
    items: [
      { id: 'ds1', name: 'Baklava', desc: 'Ənənəvi Azərbaycan baklavası, bal, qoz', price: 8, img: 'images/menu-breakfast.jpg' },
      { id: 'ds2', name: 'Şəkərbura', desc: 'Ənənəvi şəkərbura, badam, hil', price: 6, img: 'images/menu-breakfast.jpg' },
      { id: 'ds3', name: 'Paxlava', desc: 'Xəmir, qoz, bal ilə hazırlanmış paxlava', price: 7, img: 'images/menu-breakfast.jpg' },
      { id: 'ds4', name: 'Dondurma', desc: 'Ev hazırlanması dondurma, 2 top', price: 5, img: 'images/menu-breakfast.jpg' },
      { id: 'ds5', name: 'Tiramisu', desc: 'Klassik italyan tiramisu', price: 10, img: 'images/menu-breakfast.jpg' },
      { id: 'ds6', name: 'Çokoladlı kek', desc: 'İsti şokolad kek, dondurma ilə', price: 9, img: 'images/menu-breakfast.jpg' },
    ]
  }
];

/* ─── FAQ Data ─── */
const faqData = [
  {
    q: 'Moon Restaurant nə vaxt açıqdır?',
    a: 'Biz həftənin hər günü saat 08:00-dan 23:00-a qədər açığıq. Səhər yeməyi 08:00–12:00, nahar və şam isə 12:00–23:00 saatları arasında xidmət göstəririk.'
  },
  {
    q: 'Əvvəlcədən rezervasiya etmək lazımdırmı?',
    a: 'Xüsusi günlər (ad günü, toy, iş görüşü) üçün mütləq əvvəlcədən rezervasiya etməyi tövsiyə edirik. Adi ziyarətlər üçün isə yerə gəlməyiniz kifayətdir, lakin yoğun günlərdə gözləmə ola bilər.'
  },
  {
    q: 'Vegetarian yemək variantları mövcuddurmu?',
    a: 'Bəli, menyumuzda vegetarian dostane bir çox seçim var: Babaqanuş, Humus, Süzmə, Şor, Cacıq, müxtəlif salatlar, göyərti çeşidləri və daha çox. Ətraflı məlumat üçün ofisiantımıza müraciət edə bilərsiniz.'
  },
  {
    q: 'Uşaqlar üçün menyu varmı?',
    a: 'Bəli, uşaqlar üçün xüsusi ölçüdə yemək hazırlaya bilərik. Uşaq oturacaqları da mövcuddur. Ətraflı məlumat üçün bizimlə əlaqə saxlayın.'
  },
  {
    q: 'Ünvanınız haradadır?',
    a: 'Restoranimiz Bakının Köhnə Şəhər mərkəzindədir. Ətraflı ünvan üçün saytımızdakı xəritə bölməsinə baxın və ya WhatsApp vasitəsilə bizimlə əlaqə saxlayın.'
  },
  {
    q: 'Sifarişi WhatsApp üzərindən verə bilərəmmi?',
    a: 'Bəli! Saytımızdakı Menyu bölməsindən istədiyiniz məhsulları seçib "Sifariş Ver" düyməsinə bassa, sifariş avtomatik olaraq WhatsApp mesajı kimi nömrəmizə çatır. Çox rahat və sürətlidir.'
  },
  {
    q: 'Ödəniş hansı üsullarla mümkündür?',
    a: 'Nağd pul, bank kartı (Visa, MasterCard) və QR kod ödənişini qəbul edirik. Onlayn bank köçürməsi ilə bağlı əlavə məlumat üçün bizimlə əlaqə saxlayın.'
  },
  {
    q: 'Bayram günlərində açıqsınızmı?',
    a: 'Bəli, biz bütün bayram günlərində xidmət göstəririk. Böyük bayramlarda xüsusi menyu və dekorasiyalarla sizi qarşılamaqdan zövq alırıq.'
  },
  {
    q: 'Xüsusi tədbirlər üçün restoran icarəyə verilirmi?',
    a: 'Bəli, toy, ad günü, iş yemək görüşü kimi xüsusi tədbirlər üçün restoranı tam və ya qismən icarəyə vermək mümkündür. Ətraflı məlumat üçün bizimlə WhatsApp üzərindən əlaqə saxlayın.'
  }
];

/* ─── Vacancies Data ─── */
const vacanciesData = [
  {
    id: 'v1',
    icon: '👨‍🍳',
    title: 'Aşpaz',
    tags: ['Tam iş günü', 'Gündəlik ödəniş', 'Sınaq müddəti: 3 gün'],
    desc: 'Azərbaycan mətbəxi üzrə təcrübəli aşpaz axtarılır. Müasir mətbəx avadanlığından istifadə bacarığı şərtdir.',
    requirements: [
      'Minimum 2 il aşpazlıq təcrübəsi',
      'Azərbaycan mətbəxini mükəmməl bilmək',
      'Komanda işinə uyğunluq',
      'Sağlamlıq kitabçasının olması',
      'Dürüstlük və məsuliyyət'
    ],
    offers: [
      'Rəqabətli əmək haqqı',
      'Gündəlik ödəniş seçimi',
      'Yemək təminatı',
      'Dostane iş mühiti',
      'Karyera inkişafı imkanı'
    ]
  },
  {
    id: 'v2',
    icon: '🍽️',
    title: 'Ofisiant',
    tags: ['Tam/Yarım iş günü', 'Baxış açıq', 'Sınaq müddəti: 3 gün'],
    desc: 'Müştərilərə peşəkar xidmət göstərə biləcək, xoşsifət, işbatan ofisiant axtarılır.',
    requirements: [
      'Ofisiant kimi ən azı 1 il iş təcrübəsi',
      'Azərbaycan dilini səlis bilmək',
      'Rus dili bilikləri artı hesab olunur',
      'Müştərilərlə ünsiyyet qurmaq bacarığı',
      '18+ yaş'
    ],
    offers: [
      'Sabit maaş + baxış',
      'Çevik iş saatları',
      'Gündəlik ödəniş seçimi',
      'Peşəkar təlim',
      'Yemək təminatı'
    ]
  },
  {
    id: 'v3',
    icon: '💻',
    title: 'SMM Mütəxəssisi',
    tags: ['Distant/Ofis', 'Yaradıcı mühit', 'Part-time'],
    desc: 'Restoran üçün sosial media hesablarının (Instagram, TikTok) idarəedilməsi, kontent hazırlanması üzrə mütəxəssis axtarılır.',
    requirements: [
      'SMM üzrə minimum 1 il iş təcrübəsi',
      'Instagram, TikTok, Facebook platformalarını bilmək',
      'Foto/video montaj bacarığı',
      'Yaradıcı düşüncə tərzi',
      'Azərbaycan dilini mükəmməl bilmək'
    ],
    offers: [
      'Rəqabətli əmək haqqı',
      'Çevik iş saatları',
      'Uzaqdan işləmə imkanı',
      'Yaradıcı azadlıq',
      'Portfolio inkişafı'
    ]
  },
  {
    id: 'v4',
    icon: '🧹',
    title: 'Mətbəx İşçisi',
    tags: ['Tam iş günü', 'Gündəlik ödəniş'],
    desc: 'Mətbəx təmizliyi, qab-qacaq yuyulması və mətbəxin ümumi nizama salınması üçün işçi axtarılır.',
    requirements: [
      'Sağlamlıq kitabçası',
      'Ciddilik və məsuliyyət',
      'Komanda işinə uyğunluq',
      '16+ yaş',
      'Əvvəlki iş təcrübəsi arzu olunur'
    ],
    offers: [
      'Gündəlik ödəniş',
      'Yemək təminatı',
      'Qısa sınaq müddəti',
      'Dostane iş mühiti',
      'Saatbalaşlı ödəniş'
    ]
  },
  {
    id: 'v5',
    icon: '🛵',
    title: 'Kuryer',
    tags: ['Çevik saatlar', 'Gündəlik ödəniş', 'Mülkiyyətiniz olmalıdır'],
    desc: 'Bakı şəhəri daxilindəki çatdırılmalar üçün kuryer axtarılır. Öz nəqliyyat vasitəniz olmalıdır.',
    requirements: [
      'Öz motosiklet və ya velosipedi olmalıdır',
      'Bakının yollarını bilmək',
      'Müştərilərlə nəzakətli ünsiyyet',
      '18+ yaş',
      'Sürücülük vəsiqəsi (motorlu nəqliyyat üçün)'
    ],
    offers: [
      'Gündəlik ödəniş',
      'Yüksək çatdırılma komissiyası',
      'Çevik iş saatları',
      'Yemək təminatı',
      'Maraqlı iş mühiti'
    ]
  },
  {
    id: 'v6',
    icon: '💆',
    title: 'Kassir',
    tags: ['Tam iş günü', 'Rəsmi müqavilə'],
    desc: 'Restoranda ödəniş qəbulu, kassa aparatının idarə edilməsi və müştərilərə hesab təqdim edilməsi üçün kassir axtarılır.',
    requirements: [
      'Kassa aparatı ilə iş təcrübəsi',
      'Azərbaycan dilini mükəmməl bilmək',
      'Rəqəm bilikləri',
      'Dürüstlük və məsuliyyət',
      '18+ yaş'
    ],
    offers: [
      'Rəqabətli sabit maaş',
      'Rəsmi müqavilə',
      'Yemək təminatı',
      'Peşəkar inkişaf',
      'Dostane iş mühiti'
    ]
  }
];

/* =========================================
   VIEW MANAGEMENT
   ========================================= */
function showView(viewName) {
  if (currentView === viewName) return;

  // Save scroll position of current view
  const currentEl = document.getElementById('view-' + currentView);
  if (currentEl) {
    savedScrollPositions[currentView] = window.scrollY;
  }

  // Push to history
  if (viewName !== 'home') {
    viewHistory.push(currentView);
  } else {
    viewHistory = [];
  }

  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

  // Show target
  const target = document.getElementById('view-' + viewName);
  if (target) {
    target.classList.add('active');
    currentView = viewName;

    // Restore scroll position
    const savedPos = savedScrollPositions[viewName] || 0;
    window.scrollTo({ top: savedPos, behavior: 'instant' });

    // Init view content
    if (viewName === 'menu') initMenu();
    if (viewName === 'faq') initFaq();
    if (viewName === 'vacancies') initVacancies();
  }
}

function goBack() {
  if (viewHistory.length > 0) {
    const prev = viewHistory.pop();
    // Save current scroll
    savedScrollPositions[currentView] = window.scrollY;
    // Hide all
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    // Show previous
    const el = document.getElementById('view-' + prev);
    if (el) {
      el.classList.add('active');
      currentView = prev;
      const pos = savedScrollPositions[prev] || 0;
      window.scrollTo({ top: pos, behavior: 'instant' });
    }
  } else {
    showView('home');
  }
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* =========================================
   NAVBAR
   ========================================= */
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const ham = document.getElementById('hamburger');
  links.classList.toggle('open');
  ham.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 40) {
    nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
  } else {
    nav.style.boxShadow = 'none';
  }
}, { passive: true });

/* =========================================
   MENU
   ========================================= */
function initMenu() {
  renderMenu('all');
}

function renderMenu(filter) {
  const container = document.getElementById('menuContent');
  let html = '';

  menuData.forEach(cat => {
    const show = filter === 'all' || filter === cat.id;
    html += `<section class="menu-category" data-cat="${cat.id}" ${!show ? 'data-hidden="true"' : ''}>`;
    html += `<h2 class="category-title"><span>${cat.emoji}</span> ${cat.title}</h2>`;
    html += `<div class="menu-grid">`;
    cat.items.forEach(item => {
      html += buildMenuItemHTML(item, cat.title);
    });
    html += `</div></section>`;
  });

  container.innerHTML = html;
}

function buildMenuItemHTML(item, catTitle) {
  return `
    <article class="menu-item" onclick="openProductModal('${item.id}')">
      <div class="menu-item-img-wrap">
        <img class="menu-item-img" src="${item.img}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-item-body">
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-desc">${item.desc}</div>
        <div class="menu-item-footer">
          <span class="menu-item-price">${item.price} ₼</span>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart('${item.id}')" aria-label="Səbətə əlavə et" title="Səbətə əlavə et">+</button>
        </div>
      </div>
    </article>
  `;
}

function filterMenu(catId, btn) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide categories
  document.querySelectorAll('.menu-category').forEach(cat => {
    const show = catId === 'all' || cat.dataset.cat === catId;
    cat.dataset.hidden = show ? 'false' : 'true';
    cat.style.display = show ? '' : 'none';
  });
}

/* =========================================
   PRODUCT MODAL
   ========================================= */
function findItemById(id) {
  for (const cat of menuData) {
    const item = cat.items.find(i => i.id === id);
    if (item) return { item, cat };
  }
  return null;
}

function openProductModal(itemId) {
  const result = findItemById(itemId);
  if (!result) return;
  const { item, cat } = result;
  currentModalItem = item;

  document.getElementById('modalImg').src = item.img;
  document.getElementById('modalImg').alt = item.name;
  document.getElementById('modalCategory').textContent = cat.title;
  document.getElementById('modalName').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalPrice').textContent = item.price + ' ₼';

  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
  currentModalItem = null;
}

function addFromModal() {
  if (currentModalItem) {
    addToCart(currentModalItem.id);
    closeModal();
  }
}

/* =========================================
   CART
   ========================================= */
function addToCart(itemId) {
  const result = findItemById(itemId);
  if (!result) return;
  const { item } = result;

  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: itemId, name: item.name, price: item.price, qty: 1 });
  }

  updateCartUI();
  showAddFeedback();
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  updateCartUI();
}

function changeQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(itemId);
  else updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const count = cart.reduce((sum, c) => sum + c.qty, 0);

  // Update count badge
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  // Update items list
  const itemsEl = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Səbət boşdur</div>';
    if (footer) footer.style.display = 'none';
  } else {
    let html = '';
    cart.forEach(c => {
      html += `
        <div class="cart-item">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="changeQty('${c.id}', -1)">−</button>
            <span class="qty-num">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty('${c.id}', 1)">+</button>
          </div>
          <div class="cart-item-price">${(c.price * c.qty)} ₼</div>
        </div>
      `;
    });
    itemsEl.innerHTML = html;
    if (footer) {
      footer.style.display = 'block';
      document.getElementById('cartTotal').textContent = total + ' ₼';
    }
  }
}

function toggleCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = panel.classList.contains('open');

  if (isOpen) {
    panel.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  } else {
    panel.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function orderViaWhatsApp() {
  if (cart.length === 0) return;

  let msg = '🌙 *Moon Restaurant – Sifariş*\n';
  msg += '━━━━━━━━━━━━━━━━━━━━━\n';
  cart.forEach(c => {
    msg += `• ${c.name} × ${c.qty} — ${c.price * c.qty} ₼\n`;
  });
  msg += '━━━━━━━━━━━━━━━━━━━━━\n';
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  msg += `💰 *Cəmi: ${total} ₼*\n\n`;
  msg += '📍 Zəhmət olmasa masanızı/ünvanınızı bildirin.';

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener');
}

function showAddFeedback() {
  const btn = document.getElementById('cartCount');
  if (!btn) return;
  btn.style.transform = 'scale(1.4)';
  setTimeout(() => { btn.style.transform = 'scale(1)'; }, 300);
}

/* =========================================
   GALLERY – LIGHTBOX
   ========================================= */
function openLightbox(src, caption) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* =========================================
   RESERVATION
   ========================================= */
function submitReservation(e) {
  e.preventDefault();

  const name = document.getElementById('res-name').value.trim();
  const phone = document.getElementById('res-phone').value.trim();
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const guests = document.getElementById('res-guests').value;
  const occasion = document.getElementById('res-occasion').value;
  const note = document.getElementById('res-note').value.trim();

  // Format date
  const dateObj = new Date(date);
  const formatted = dateObj.toLocaleDateString('az-AZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  let msg = '🌙 *Moon Restaurant – Rezervasiya*\n';
  msg += '━━━━━━━━━━━━━━━━━━━━━\n';
  msg += `👤 Ad Soyad: *${name}*\n`;
  msg += `📞 Telefon: *${phone}*\n`;
  msg += `📅 Tarix: *${formatted}*\n`;
  msg += `⏰ Saat: *${time}*\n`;
  msg += `👥 Qonaq sayı: *${guests} nəfər*\n`;
  if (occasion) msg += `🎉 Məqsəd: *${occasion}*\n`;
  if (note) msg += `📝 Qeyd: ${note}\n`;
  msg += '━━━━━━━━━━━━━━━━━━━━━\n';
  msg += 'Rezervasiyamı təsdiq edirsiniz?';

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener');
}

/* =========================================
   FAQ
   ========================================= */
function initFaq() {
  const list = document.getElementById('faqList');
  if (!list || list.dataset.initialized) return;
  list.dataset.initialized = 'true';

  let html = '';
  faqData.forEach((faq, i) => {
    html += `
      <div class="faq-item" id="faq-${i}">
        <div class="faq-question" onclick="toggleFaq(${i})">
          <span>${faq.q}</span>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">${faq.a}</div>
      </div>
    `;
  });
  list.innerHTML = html;
}

function toggleFaq(idx) {
  const item = document.getElementById('faq-' + idx);
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

/* =========================================
   VACANCIES
   ========================================= */
function initVacancies() {
  const grid = document.getElementById('vacanciesGrid');
  if (!grid || grid.dataset.initialized) return;
  grid.dataset.initialized = 'true';

  let html = '';
  vacanciesData.forEach(vac => {
    const tagsHtml = vac.tags.map(t => `<span class="vac-tag">${t}</span>`).join('');
    html += `
      <div class="vacancy-card" onclick="openVacModal('${vac.id}')">
        <div class="vacancy-icon">${vac.icon}</div>
        <h3>${vac.title}</h3>
        <div class="vacancy-meta">${tagsHtml}</div>
        <p>${vac.desc}</p>
        <span class="vacancy-apply">Müraciət et →</span>
      </div>
    `;
  });
  grid.innerHTML = html;
}

function openVacModal(vacId) {
  const vac = vacanciesData.find(v => v.id === vacId);
  if (!vac) return;
  currentVacancy = vac;

  document.getElementById('vacIcon').textContent = vac.icon;
  document.getElementById('vacTitle').textContent = vac.title;

  const tagsHtml = vac.tags.map(t => `<span class="vac-tag">${t}</span>`).join('');
  document.getElementById('vacTags').innerHTML = tagsHtml;

  document.getElementById('vacDesc').textContent = vac.desc;

  const reqsHtml = vac.requirements.map(r => `<li>${r}</li>`).join('');
  document.getElementById('vacReqs').innerHTML = reqsHtml;

  const offersHtml = vac.offers.map(o => `<li>${o}</li>`).join('');
  document.getElementById('vacOffers').innerHTML = offersHtml;

  document.getElementById('vacModalOverlay').classList.add('open');
  document.getElementById('vacancyModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVacModal() {
  document.getElementById('vacModalOverlay').classList.remove('open');
  document.getElementById('vacancyModal').classList.remove('open');
  document.body.style.overflow = '';
  currentVacancy = null;
}

function applyVacancy() {
  if (!currentVacancy) return;
  const msg = `🌙 *Moon Restaurant – Vakansiya Müraciəti*\n━━━━━━━━━━━━━━━━━━━━━\nVakansiya: *${currentVacancy.title}*\n━━━━━━━━━━━━━━━━━━━━━\nSalam! "${currentVacancy.title}" vəzifəsinə müraciət etmək istəyirəm. Zəhmət olmasa mənimlə əlaqə saxlayın.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener');
}

/* =========================================
   SET MIN DATE FOR RESERVATION
   ========================================= */
(function setMinDate() {
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
})();

/* =========================================
   KEYBOARD ESC
   ========================================= */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeModal();
    closeVacModal();
    if (document.getElementById('cartPanel').classList.contains('open')) toggleCart();
  }
});

/* =========================================
   INIT
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
});
