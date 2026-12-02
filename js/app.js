// Li Auto Uzbekistan Prototype — Data & Interactive Logic

const USD_RATE = 12670; // Reference UZS per 1 USD

const CARS = [
  {
    id: 'l6',
    name: 'Li L6',
    category: 'erev',
    seats: 5,
    seatTag: '5seat',
    tag: 'Ommabop • EREV',
    tagRu: 'Популярный • EREV',
    descUz: 'Shahar va sayohatlar uchun moʻljallangan ixcham 5 oʻrindiqli premium gibrid krossover.',
    descRu: 'Компактный 5-местный премиальный гибридный кроссовер для города и путешествий.',
    image: 'modellar/li-l6/model.png',
    detailImage: 'modellar/li-l6/detail.jpg',
    gallery: [
      'modellar/li-l6/detail.jpg',
      'modellar/li-l6/model.png',
      'modellar/li-l6/gallery/gal-1.webp',
      'modellar/li-l6/gallery/gal-2.webp',
      'modellar/li-l6/gallery/gal-3.webp',
      'modellar/li-l6/gallery/gal-4.webp',
      'modellar/li-l6/gallery/gal-5.webp',
      'modellar/li-l6/gallery/gal-6.webp',
      'modellar/li-l6/gallery/gal-7.webp',
      'modellar/li-l6/gallery/gal-8.webp'
    ],
    power: '408 o.k.',
    accel: '5.4 s',
    range: '1 390 km',
    evRange: '212 km (CLTC)',
    battery: '36.8 kVt·soat',
    drivetrain: 'Toʻliq uzatma (AWD)',
    basePriceUzs: 569900000,
    trims: [
      { name: 'Pro', addUzs: 0 },
      { name: 'Max', addUzs: 48000000 }
    ]
  },
  {
    id: 'l7',
    name: 'Li L7',
    category: 'erev',
    seats: 5,
    seatTag: '5seat',
    tag: 'Eng koʻp sotilgan',
    tagRu: 'Бестселлер',
    descUz: 'Keng orqa salon, pnevmatik osma va maksimal qulaylikka ega 5 oʻrindiqli flagman SUV.',
    descRu: '5-местный флагманский SUV с просторным вторым рядом и пневмоподвеской.',
    image: 'modellar/li-l7/model.png',
    detailImage: 'modellar/li-l7/detail.jpg',
    gallery: [
      'modellar/li-l7/detail.jpg',
      'modellar/li-l7/model.png',
      'modellar/li-l7/gallery/gal-1.webp',
      'modellar/li-l7/gallery/gal-2.webp',
      'modellar/li-l7/gallery/gal-3.webp',
      'modellar/li-l7/gallery/gal-4.webp',
      'modellar/li-l7/gallery/gal-5.webp',
      'modellar/li-l7/gallery/gal-6.webp',
      'modellar/li-l7/gallery/gal-7.webp',
      'modellar/li-l7/gallery/gal-8.webp'
    ],
    power: '449 o.k.',
    accel: '5.3 s',
    range: '1 421 km',
    evRange: '286 km (CLTC)',
    battery: '52.3 kVt·soat',
    drivetrain: 'Toʻliq uzatma (AWD)',
    basePriceUzs: 759900000,
    trims: [
      { name: 'Pro', addUzs: 0 },
      { name: 'Max', addUzs: 55000000 },
      { name: 'Ultra', addUzs: 105000000 }
    ]
  },
  {
    id: 'l8',
    name: 'Li L8',
    category: 'erev',
    seats: 6,
    seatTag: '6seat',
    tag: '6 Oʻrindiqli Oila SUV',
    tagRu: '6-местный семейный SUV',
    descUz: 'Uch qatorli biznes-klass oʻrindiqlar va oilaviy uzoq safarlar uchun mukammal balans.',
    descRu: 'Трёхрядный семейный SUV бизнес-класса для комфортных дальних поездок.',
    image: 'assets/images/model-l8.jpg',
    gallery: [
      'assets/images/model-l8.jpg',
      'modellar/tech/smart-space.webp',
      'modellar/tech/erev.webp',
      'modellar/tech/air-suspension.webp'
    ],
    power: '449 o.k.',
    accel: '5.3 s',
    range: '1 415 km',
    evRange: '280 km (CLTC)',
    battery: '52.3 kVt·soat',
    drivetrain: 'Toʻliq uzatma (AWD)',
    basePriceUzs: 869900000,
    trims: [
      { name: 'Pro', addUzs: 0 },
      { name: 'Max', addUzs: 60000000 },
      { name: 'Ultra', addUzs: 120000000 }
    ]
  },
  {
    id: 'l9',
    name: 'Li L9',
    category: 'erev',
    seats: 6,
    seatTag: '6seat',
    tag: 'Flagman SUV',
    tagRu: 'Флагманский SUV',
    descUz: 'Oʻrnatilgan muzlatgich, orqa 15.7" OLED kinoteatr va ikki kamerali pnevmo-osma.',
    descRu: 'Встроенный холодильник, задний OLED-экран 15.7" и двухкамерная пневмоподвеска.',
    image: 'modellar/li-l9/model.png',
    detailImage: 'modellar/li-l9/detail.jpg',
    gallery: [
      'modellar/li-l9/detail.jpg',
      'modellar/li-l9/model.png',
      'modellar/li-l9/gallery/gal-1.webp',
      'modellar/li-l9/gallery/gal-2.webp',
      'modellar/li-l9/gallery/gal-3.webp',
      'modellar/li-l9/gallery/gal-4.webp',
      'modellar/li-l9/gallery/gal-5.webp',
      'modellar/li-l9/gallery/gal-6.webp',
      'modellar/li-l9/gallery/gal-7.webp',
      'modellar/li-l9/gallery/gal-8.webp'
    ],
    power: '449 o.k.',
    accel: '5.2 s',
    range: '1 412 km',
    evRange: '280 km (CLTC)',
    battery: '52.3 kVt·soat',
    drivetrain: 'Toʻliq uzatma (AWD)',
    basePriceUzs: 999900000,
    trims: [
      { name: 'Ultra', addUzs: 0 }
    ]
  },
  {
    id: 'mega',
    name: 'Li MEGA',
    category: 'bev',
    seats: 7,
    seatTag: '6seat',
    tag: '100% Elektr • 800V',
    tagRu: '100% Электро • 800V',
    descUz: 'Futuristik aerodinamik dizayn va 12 daqiqada 500 km quvvat oladigan 7 oʻrindiqli elektr MPV.',
    descRu: 'Футуристичный 7-местный электро-MPV с зарядкой на 500 км всего за 12 минут.',
    image: 'modellar/li-mega/model.png',
    detailImage: 'modellar/li-mega/detail.jpg',
    gallery: [
      'modellar/li-mega/detail.jpg',
      'modellar/li-mega/model.png',
      'modellar/li-mega/gallery/gal-1.webp',
      'modellar/li-mega/gallery/gal-2.webp',
      'modellar/li-mega/gallery/gal-3.webp',
      'modellar/li-mega/gallery/gal-4.webp',
      'modellar/li-mega/gallery/gal-5.webp',
      'modellar/li-mega/gallery/gal-6.webp',
      'modellar/li-mega/gallery/gal-7.webp',
      'modellar/li-mega/gallery/gal-8.webp'
    ],
    power: '544 o.k.',
    accel: '5.5 s',
    range: '710 km',
    evRange: '710 km (BEV)',
    battery: '102.7 kVt·soat (5C)',
    drivetrain: 'Toʻliq uzatma (AWD)',
    basePriceUzs: 1219000000,
    trims: [
      { name: 'Ultra', addUzs: 0 }
    ]
  },
  {
    id: 'i8',
    name: 'Li i8',
    category: 'bev',
    seats: 6,
    seatTag: '6seat',
    tag: 'Yangi • 100% Elektr',
    tagRu: 'Новинка • 100% Электро',
    descUz: '6 oʻrindiqli zamonaviy elektr flagman SUV — 800V tezkor quvvatlash va aerodinamik dizayn.',
    descRu: 'Новый 6-местный электрический SUV с архитектурой 800V и сверхбыстрой зарядкой.',
    image: 'modellar/li-i8/model.png',
    detailImage: 'modellar/li-i8/detail.jpg',
    gallery: [
      'modellar/li-i8/detail.jpg',
      'modellar/li-i8/model.png',
      'modellar/tech/smart-space.webp',
      'modellar/tech/charging.webp',
      'modellar/tech/autopilot.webp'
    ],
    power: '544 o.k.',
    accel: '4.5 s',
    range: '720 km',
    evRange: '720 km (BEV)',
    battery: '97.8 kVt·soat (5C)',
    drivetrain: 'Toʻliq uzatma (AWD)',
    basePriceUzs: 949900000,
    trims: [
      { name: 'Pro', addUzs: 0 },
      { name: 'Max', addUzs: 55000000 },
      { name: 'Ultra', addUzs: 105000000 }
    ]
  }
];

const EXT_COLORS = [
  { id: 'black', nameUz: 'Qora Obsidiyan', nameRu: 'Чёрный обсидиан', hex: '#141619', filter: 'brightness(0.28) contrast(1.35) saturate(0.2)' },
  { id: 'white', nameUz: 'Marvarid Oq', nameRu: 'Жемчужно-белый', hex: '#f3f4f6', filter: 'brightness(1.06) saturate(0.95) contrast(1.02)' },
  { id: 'emerald', nameUz: 'Zumrad Yashil', nameRu: 'Изумрудный', hex: '#1f3a34', filter: 'sepia(1) hue-rotate(108deg) saturate(1.8) brightness(0.55) contrast(1.18)' },
  { id: 'silver', nameUz: 'Titan Kulrang', nameRu: 'Титановый серый', hex: '#6b7280', filter: 'brightness(0.68) contrast(1.15) saturate(0.1)' },
  { id: 'gold', nameUz: 'Shampan Oltin', nameRu: 'Шампань золото', hex: '#c59b6d', filter: 'sepia(0.85) hue-rotate(5deg) saturate(1.5) brightness(0.88) contrast(1.08)' }
];

const INT_COLORS = [
  { id: 'cream', nameUz: 'Krem Nappa', nameRu: 'Кремовая Nappa', hex: '#e8dfd1' },
  { id: 'cognac', nameUz: 'Konyak Jigarrang', nameRu: 'Коньячный', hex: '#8b5a3c' },
  { id: 'dark', nameUz: 'Qora Sport', nameRu: 'Чёрный спорт', hex: '#1e2024' }
];

const TECH_CONTENT = {
  erev: {
    uz: {
      title: 'EREV — Cheklovlarsiz elektr harakat',
      desc: 'Shahar ichida 100% jim va tejamkor elektr rejimida yuring, uzoq safarlarda esa benzin generatori akkumulyatorni quvvatlab, 1 400 km gacha yoʻl bosishni taʼminlaydi.',
      points: ['286 km gacha sof elektrda yurish', 'Yoqilgʻi sarfi atigi 5.9 L / 100 km', 'Oʻzbekistonning barcha viloyatlariga mos']
    },
    ru: {
      title: 'EREV — Электромобиль без ограничений',
      desc: 'Передвигайтесь по городу на 100% электротяге, а на трассе бензиновый генератор подзаряжает батарею, обеспечивая запас хода до 1 400 км.',
      points: ['До 286 км только на электричестве', 'Расход топлива всего 5.9 л / 100 км', 'Полная адаптация к дорогам Узбекистана']
    }
  },
  cabin: {
    uz: {
      title: 'Aqlli oilaviy kinoteatr va dam olish maskani',
      desc: 'Ikki dona 15.7 dyuymli 3K OLED ekran, 21 ta dinamikli Dolby Atmos audio tizimi, massajli Nappa charm oʻrindiqlar va oʻrnatilgan muzlatgich.',
      points: ['Qualcomm Snapdragon 8295P protsessori', 'Orqa yoʻlovchilar uchun alohida OLED ekran', 'Isitish va sovutish funksiyali muzlatgich']
    },
    ru: {
      title: 'Интеллектуальный салон премиум-класса',
      desc: 'Два 15.7-дюймовых 3K OLED-экрана, аудиосистема Dolby Atmos с 21 динамиком, сиденья из кожи Nappa с массажем и встроенный холодильник.',
      points: ['Процессор Qualcomm Snapdragon 8295P', 'Отдельный OLED-экран для заднего ряда', 'Встроенный холодильник с подогревом']
    }
  },
  air: {
    uz: {
      title: 'Magic Carpet ikki kamerali pnevmatik osma',
      desc: 'Yoʻl notekisliklarini soniyasiga 100 marta tahlil qilib, kuzov balandligi va yumshoqligini avtomatik moslaydi.',
      points: ['Kuzov balandligini 80 mm gacha oʻzgartirish', 'Yuklash uchun qulay pasayish rejimi', 'Sport va Komfort boshqaruv rejimlari']
    },
    ru: {
      title: 'Двухкамерная пневмоподвеска Magic Carpet',
      desc: 'Анализирует дорожное покрытие 100 раз в секунду и мгновенно адаптирует жёсткость и клиренс.',
      points: ['Регулировка клиренса до 80 мм', 'Режим удобной посадки и погрузки', 'Мгновенное переключение Спорт / Комфорт']
    }
  },
  adas: {
    uz: {
      title: 'Li AD Max — Intellektual xavfsizlik tizimi',
      desc: 'Tom qismidagi LiDAR sensori, 11 ta kamera va ikki NVIDIA Orin-X chipi 360° himoya hamda avtomatik parkovkani taʼminlaydi.',
      points: ['128-chiziqli LiDAR lazer radari', 'Shahar va trassada adaptiv kruiz-nazorat', 'Avtomatik favqulodda tormozlash (AEB)']
    },
    ru: {
      title: 'Li AD Max — Интеллектуальный автопилот',
      desc: 'Лидар на крыше, 11 камер и два чипа NVIDIA Orin-X обеспечивают круговой контроль 360° и автоматическую парковку.',
      points: ['128-линейный LiDAR на крыше', 'Адаптивный круиз-контроль', 'Система автоматического экстренного торможения']
    }
  }
};

const I18N = {
  uz: {
    brand_sub: 'Oʻzbekiston • Vector Auto',
    nav_models: 'Modellar',
    nav_compare: 'Taqqoslash',
    nav_config: 'Konfigurator',
    nav_tech: 'Texnologiya',
    nav_credit: 'Kredit',
    nav_service: 'Rasmiy Servis',
    nav_contact: 'Aloqa',
    btn_leads: 'Arizalar',
    btn_testdrive: 'Test-drayv',
    hero_badge: 'Oʻzbekistondagi Rasmiy Diler • Vector Auto Holding',
    hero_title: 'Kelajak harakati.<br />Oila va biznes uchun.',
    hero_desc: 'Li Auto (Lixiang) intellektual EREV va elektr avtomobillari — 1 400 km gacha yurish zaxirasi, pnevmatik qulaylik va rasmiy 5 yillik zavod kafolati bilan.',
    hero_cta_models: 'Modellarni koʻrish',
    hero_cta_config: 'Narxni hisoblash',
    stat_range: 'Umumiy yurish zaxirasi',
    stat_accel: '0–100 km/soat tezlanish',
    stat_warranty: 'Rasmiy zavod kafolati',
    stat_power: 'Toʻliq uzatma (AWD)',
    models_kicker: 'MODELLAR QATORI',
    models_title: 'Oʻzingizga mos Li Auto ni tanlang',
    filter_all: 'Barchasi',
    filter_erev: 'EREV Gibrid',
    filter_bev: '100% Elektr',
    filter_5: '5 Oʻrindiqli',
    filter_6: '6–7 Oʻrindiqli',
    config_kicker: 'ONLAYN KONFIGURATOR',
    config_title: 'Avtomobilingizni oʻzingiz yigʻing',
    cfg_selected: 'Tanlangan komplektatsiya',
    cfg_price_label: 'Taxminiy narxi',
    cfg_step1: '1. Modelni tanlang',
    cfg_step2: '2. Komplektatsiya',
    cfg_step3: '3. Kuzov rangi',
    cfg_step4: '4. Salon rangi',
    cfg_order_btn: 'Ushbu komplektatsiyani buyurtma qilish',
    tech_kicker: 'INNOVATSIYA VA QULAYLIK',
    tech_title: 'Har bir kilometrda aqlli texnologiya',
    tech_float: '3K OLED Sensorli Ekranlar & Qualcomm Snapdragon 8295',
    tech_tab_erev: 'EREV Tizimi',
    tech_tab_cabin: 'Aqlli Salon',
    tech_tab_air: 'Pnevmo-osma',
    tech_tab_adas: 'AD Max Avtopilot',
    calc_kicker: 'MOLIYAVIY DASTURLAR',
    calc_title: 'Avtokredit va Lizing kalkulyatori',
    calc_sub: 'Rasmiy hamkor banklar orqali qulay shartlarda xarid qiling.',
    calc_car_price: 'Avtomobil narxi',
    calc_down: 'Boshlangʻich toʻlov',
    calc_term: 'Muddat (oy)',
    calc_monthly: 'Oylik toʻlov (taxminiy)',
    calc_loan_sum: 'Kredit summasi',
    calc_rate: 'Yillik foiz stavkasi',
    calc_docs: 'Kerakli hujjatlar',
    calc_docs_val: 'Pasport / ID-karta',
    calc_apply: 'Kreditga ariza qoldirish',
    srv_kicker: 'RASMIY KAFOLAT VA SERVIS',
    srv_title: 'Nega aynan rasmiy diler?',
    srv_1_t: '5 Yil Rasmiy Kafolat',
    srv_1_d: 'Avtomobil va asosiy batareya tizimi uchun zavod tomonidan tasdiqlangan rasmiy kafolat va texnik yordam.',
    srv_2_t: 'Rasmiy Master-Akkaunt',
    srv_2_d: 'Hech qanday blokirovkasiz Oʻzbekistonga moslashtirilgan dasturiy taʼminot, OTA yangilanishlar va mobil ilova.',
    srv_3_t: 'Sertifikatlangan Servis',
    srv_3_d: 'Toshkent markazida original ehtiyot qismlar ombori va Li Auto mutaxassislari tomonidan xizmat koʻrsatish.',
    srv_4_t: 'Zaryadlash Infratuzilmasi',
    srv_4_d: 'Har bir xaridorga uy uchun original 7 kVt quvvatlash qurilmasi va oʻrnatish boʻyicha konsultatsiya.',
    cnt_kicker: 'SHOURUM VA ALOQA',
    cnt_title: 'Test-drayvga yoziling',
    cnt_lead: 'Toshkentdagi rasmiy Li Auto shourumiga tashrif buyuring va avtomobil imkoniyatlarini shaxsan sinab koʻring.',
    cnt_addr_l: 'Manzil',
    cnt_addr_v: 'Toshkent sh., Shayxontohur tumani, Furqat koʻchasi (A06, A08 bloklar)',
    cnt_landmark: 'Moʻljal: Xalqlar Doʻstligi metro bekati',
    cnt_phone_l: 'Telefon',
    cnt_hours_l: 'Ish vaqti',
    cnt_hours_v: 'Har kuni, 09:00 – 21:00',
    form_title: 'Ariza qoldirish',
    form_name: 'Ismingiz',
    form_phone: 'Telefon raqamingiz',
    form_model: 'Qiziqtirgan model',
    form_date: 'Qulay sana',
    form_note: 'Qoʻshimcha izoh (ixtiyoriy)',
    form_submit: 'Soʻrov yuborish',
    footer_note: 'Ushbu veb-sayt liauto.com.uz platformasining interaktiv prototipi hisoblanadi. Narxlar va texnik koʻrsatkichlar maʼlumot sifatida keltirilgan.',
    cmp_kicker: 'TAQQOSLASH',
    cmp_title: 'Modellarni yonma-yon solishtiring',
    cmp_m1: '1-model',
    cmp_m2: '2-model',
    cmp_m3: '3-model',
    faq_kicker: 'SAVOL-JAVOBLAR',
    faq_title: 'Koʻp beriladigan savollar',
    ti_kicker: 'TRADE-IN DASTURI',
    ti_title: 'Eski mashinangizni yangi Li Auto ga almashtiring',
    ti_desc: 'Joriy avtomobilingizni 1 soat ichida baholang va uni yangi Li Auto xaridida boshlangʻich toʻlov sifatida ishlating.',
    ti_cur_car: 'Joriy avtomobilingiz',
    ti_year: 'Ishlab chiqarilgan yili',
    ti_target: 'Yangi Li Auto modeli',
    ti_est_val: 'Eski mashina taxminiy bahosi',
    ti_bonus: 'Trade-In qoʻshimcha chegirma',
    ti_diff: 'Toʻlanadigan farq (taxminiy)',
    ti_apply: 'Trade-In baholashga yozilish',
    stk_kicker: 'TEZKOR YETKAZIB BERISH',
    stk_title: 'Shourumda mavjud avtomobillar',
    stk_ready: 'Bugun olib ketish',
    stk_transit: 'Yoʻlda (7 kun)',
    sav_kicker: 'TEJAMKORLIK KALKULYATORI',
    sav_title: 'EREV bilan qancha mablagʻ tejaysiz?',
    sav_desc: 'Oddiy 3.0L benzinli SUV (14 L / 100 km) bilan Li Auto EREV xarajatlarini solishtiring.',
    sav_km_label: 'Kunlik oʻrtacha masofa',
    sav_month: 'Oylik tejamkorlik',
    sav_year: 'Yillik tejamkorlik',
    sav_5year: '5 yillik umumiy foyda',
    rev_kicker: 'MIJOZLAR FIKRI',
    rev_title: 'Oʻzbekistondagi Li Auto egalari nima deydi?'
  },
  ru: {
    brand_sub: 'Узбекистан • Vector Auto',
    nav_models: 'Модели',
    nav_compare: 'Сравнение',
    nav_config: 'Конфигуратор',
    nav_tech: 'Технологии',
    nav_credit: 'Кредит',
    nav_service: 'Официальный сервис',
    nav_contact: 'Контакты',
    btn_leads: 'Заявки',
    btn_testdrive: 'Тест-драйв',
    hero_badge: 'Официальный дилер в Узбекистане • Vector Auto Holding',
    hero_title: 'Движение будущего.<br />Для семьи и бизнеса.',
    hero_desc: 'Интеллектуальные автомобили Li Auto (Lixiang) — запас хода до 1 400 км, пневматический комфорт и официальная заводская гарантия 5 лет.',
    hero_cta_models: 'Смотреть модели',
    hero_cta_config: 'Рассчитать цену',
    stat_range: 'Общий запас хода',
    stat_accel: 'Разгон 0–100 км/ч',
    stat_warranty: 'Официальная гарантия',
    stat_power: 'Полный привод (AWD)',
    models_kicker: 'МОДЕЛЬНЫЙ РЯД',
    models_title: 'Выберите свой Li Auto',
    filter_all: 'Все',
    filter_erev: 'EREV Гибрид',
    filter_bev: '100% Электро',
    filter_5: '5 мест',
    filter_6: '6–7 мест',
    config_kicker: 'ОНЛАЙН-КОНФИГУРАТОР',
    config_title: 'Соберите свой автомобиль',
    cfg_selected: 'Выбранная комплектация',
    cfg_price_label: 'Ориентировочная цена',
    cfg_step1: '1. Выберите модель',
    cfg_step2: '2. Комплектация',
    cfg_step3: '3. Цвет кузова',
    cfg_step4: '4. Цвет салона',
    cfg_order_btn: 'Заказать эту комплектацию',
    tech_kicker: 'ИННОВАЦИИ И КОМФОРТ',
    tech_title: 'Умные технологии в каждом километре',
    tech_float: '3K OLED-экраны и процессор Qualcomm Snapdragon 8295',
    tech_tab_erev: 'Система EREV',
    tech_tab_cabin: 'Умный салон',
    tech_tab_air: 'Пневмоподвеска',
    tech_tab_adas: 'Автопилот AD Max',
    calc_kicker: 'ФИНАНСОВЫЕ ПРОГРАММЫ',
    calc_title: 'Калькулятор автокредита и лизинга',
    calc_sub: 'Оформите покупку на выгодных условиях через банки-партнёры.',
    calc_car_price: 'Стоимость автомобиля',
    calc_down: 'Первоначальный взнос',
    calc_term: 'Срок (мес.)',
    calc_monthly: 'Ежемесячный платёж (ориентировочно)',
    calc_loan_sum: 'Сумма кредита',
    calc_rate: 'Годовая ставка',
    calc_docs: 'Документы',
    calc_docs_val: 'Паспорт / ID-карта',
    calc_apply: 'Подать заявку на кредит',
    srv_kicker: 'ОФИЦИАЛЬНАЯ ГАРАНТИЯ И СЕРВИС',
    srv_title: 'Почему именно официальный дилер?',
    srv_1_t: 'Официальная гарантия 5 лет',
    srv_1_d: 'Подтверждённая заводом гарантия на автомобиль и высоковольтную батарею.',
    srv_2_t: 'Официальный мастер-аккаунт',
    srv_2_d: 'Адаптированное ПО без блокировок, OTA-обновления и мобильное приложение.',
    srv_3_t: 'Сертифицированный сервис',
    srv_3_d: 'Склад оригинальных запчастей в центре Ташкента и сертифицированные мастера.',
    srv_4_t: 'Зарядная инфраструктура',
    srv_4_d: 'Оригинальная домашняя зарядная станция 7 кВт и консультация по установке.',
    cnt_kicker: 'ШОУРУМ И КОНТАКТЫ',
    cnt_title: 'Запишитесь на тест-драйв',
    cnt_lead: 'Посетите официальный шоурум Li Auto в Ташкенте и испытайте автомобиль лично.',
    cnt_addr_l: 'Адрес',
    cnt_addr_v: 'г. Ташкент, Шайхантахурский р-н, ул. Фурката (блоки A06, A08)',
    cnt_landmark: 'Ориентир: станция метро «Халклар Дустлиги»',
    cnt_phone_l: 'Телефон',
    cnt_hours_l: 'Режим работы',
    cnt_hours_v: 'Ежедневно, 09:00 – 21:00',
    form_title: 'Оставить заявку',
    form_name: 'Ваше имя',
    form_phone: 'Номер телефона',
    form_model: 'Интересующая модель',
    form_date: 'Удобная дата',
    form_note: 'Комментарий (необязательно)',
    form_submit: 'Отправить заявку',
    footer_note: 'Данный сайт является интерактивным прототипом платформы liauto.com.uz. Цены и характеристики носят информационный характер.',
    cmp_kicker: 'СРАВНЕНИЕ',
    cmp_title: 'Сравните модели рядом',
    cmp_m1: 'Модель 1',
    cmp_m2: 'Модель 2',
    cmp_m3: 'Модель 3',
    faq_kicker: 'ВОПРОСЫ И ОТВЕТЫ',
    faq_title: 'Часто задаваемые вопросы',
    ti_kicker: 'ПРОГРАММА TRADE-IN',
    ti_title: 'Обменяйте старое авто на новый Li Auto',
    ti_desc: 'Оцените текущий автомобиль за 1 час и используйте его в качестве первоначального взноса.',
    ti_cur_car: 'Ваш текущий автомобиль',
    ti_year: 'Год выпуска',
    ti_target: 'Новый Li Auto',
    ti_est_val: 'Ориентировочная оценка',
    ti_bonus: 'Дополнительная выгода Trade-In',
    ti_diff: 'Доплата (ориентировочно)',
    ti_apply: 'Записаться на оценку Trade-In',
    stk_kicker: 'БЫСТРАЯ ДОСТАВКА',
    stk_title: 'Автомобили в наличии в шоуруме',
    stk_ready: 'Забрать сегодня',
    stk_transit: 'В пути (7 дней)',
    sav_kicker: 'КАЛЬКУЛЯТОР ЭКОНОМИИ',
    sav_title: 'Сколько вы сэкономите с EREV?',
    sav_desc: 'Сравните расходы Li Auto EREV с обычным 3.0L бензиновым внедорожником (14 л / 100 км).',
    sav_km_label: 'Средний пробег в день',
    sav_month: 'Экономия в месяц',
    sav_year: 'Экономия в год',
    sav_5year: 'Выгода за 5 лет',
    rev_kicker: 'ОТЗЫВЫ КЛИЕНТОВ',
    rev_title: 'Что говорят владельцы Li Auto в Узбекистане?'
  }
};

const IN_STOCK = [
  {
    id: 'stk-l9',
    model: 'Li L9 Ultra',
    carId: 'l9',
    colorUz: 'Qora Obsidiyan • Krem Nappa',
    colorRu: 'Чёрный обсидиан • Кремовая Nappa',
    status: 'ready',
    vin: 'VIN ...8492',
    priceUzs: 999900000,
    image: 'modellar/li-l9/model.png'
  },
  {
    id: 'stk-l7',
    model: 'Li L7 Max',
    carId: 'l7',
    colorUz: 'Zumrad Yashil • Konyak',
    colorRu: 'Изумрудный • Коньячный',
    status: 'ready',
    vin: 'VIN ...3107',
    priceUzs: 814900000,
    image: 'modellar/li-l7/model.png'
  },
  {
    id: 'stk-l6',
    model: 'Li L6 Pro',
    carId: 'l6',
    colorUz: 'Marvarid Oq • Qora Sport',
    colorRu: 'Жемчужно-белый • Чёрный спорт',
    status: 'ready',
    vin: 'VIN ...5521',
    priceUzs: 569900000,
    image: 'modellar/li-l6/model.png'
  },
  {
    id: 'stk-l8',
    model: 'Li L8 Ultra',
    carId: 'l8',
    colorUz: 'Shampan Oltin • Krem Nappa',
    colorRu: 'Шампань золото • Кремовая Nappa',
    status: 'transit',
    vin: 'VIN ...9044',
    priceUzs: 989900000,
    image: 'assets/images/model-l8.jpg'
  },
  {
    id: 'stk-i8',
    model: 'Li i8 Max',
    carId: 'i8',
    colorUz: 'Kosmopolit Kulrang • Krem',
    colorRu: 'Космический серый • Кремовая',
    status: 'transit',
    vin: 'VIN ...4102',
    priceUzs: 1004900000,
    image: 'modellar/li-i8/model.png'
  }
];

const REVIEWS = [
  {
    name: 'Sardorbek Raximov',
    cityUz: 'Toshkent • Li L9 Ultra',
    cityRu: 'Ташкент • Li L9 Ultra',
    textUz: 'Oilam bilan Samarqand va Zominga bir marta benzin va quvvat bilan borib keldik. Pnevmo-osma yoʻl notekisligini umuman sezdirmaydi, orqa ekran bolalar uchun juda qulay.',
    textRu: 'С семьёй съездили в Самарканд на одном баке и заряде. Пневмоподвеска идеально глотает неровности, а задний экран — спасение в дороге.'
  },
  {
    name: 'Dilshod Karimov',
    cityUz: 'Toshkent • Li L7 Max',
    cityRu: 'Ташкент • Li L7 Max',
    textUz: 'Shahar ichida faqat elektrda yuraman, oyiga yoqilgʻiga deyarli xarajat qilmayapman. Rasmiy dilerdan olganim uchun Master-akkaunt va servis muammosiz ishlayapti.',
    textRu: 'По городу езжу только на электричестве, на бензин почти не трачусь. Официальный мастер-аккаунт и сервис работают без нареканий.'
  },
  {
    name: 'Azizbek Tursunov',
    cityUz: 'Fargʻona • Li L6 Pro',
    cityRu: 'Фергана • Li L6 Pro',
    textUz: 'Avvalgi benzinli mashinamni Trade-In orqali topshirib, shu kunning oʻzida Li L6 olib chiqdim. Dinamikasi va salon sifati bu narx uchun tengsiz.',
    textRu: 'Сдал старую машину по Trade-In и в тот же день уехал на новом Li L6. Динамика и качество салона за эту цену вне конкуренции.'
  }
];

let currentStockFilter = 'all';

const FAQ_DATA = [
  {
    qUz: 'EREV gibrid tizimi oddiy gibriddan nimasi bilan farq qiladi?',
    aUz: 'Li Auto EREV tizimida gʻildiraklarni faqat elektr motorlar harakatlantiradi. Benzin dvigateli esa gʻildiraklarga ulanmagan — u faqat batareyani quvvatlovchi generator vazifasini bajaradi. Shu bois mashina elektromobil kabi jim va tez yuradi, lekin benzin quyib 1 400 km gacha yoʻl bosish mumkin.',
    qRu: 'Чем система EREV отличается от обычного гибрида?',
    aRu: 'В системе Li Auto EREV колёса вращают исключительно электромоторы. Бензиновый двигатель работает только как генератор для подзарядки батареи, обеспечивая динамику электрокара и запас хода до 1 400 км.'
  },
  {
    qUz: 'Rasmiy dilerdan olingan Li Auto da Master-akkaunt muammosi boʻladimi?',
    aUz: 'Yoʻq. Vector Auto rasmiy dilerlik tarmogʻi orqali sotiladigan barcha avtomobillar Oʻzbekiston hududi uchun sertifikatlangan rasmiy Master-akkaunt, kafolat va muntazam OTA yangilanishlar bilan taʼminlanadi.',
    qRu: 'Есть ли проблемы с мастер-аккаунтом у официальных автомобилей?',
    aRu: 'Нет. Автомобили, приобретённые у официального дилера Vector Auto, поставляются с официальным мастер-аккаунтом, поддержкой мобильного приложения и регулярными OTA-обновлениями в Узбекистане.'
  },
  {
    qUz: 'Avtomobilga necha yil kafolat beriladi?',
    aUz: 'Rasmiy dilerlik markazi tomonidan avtomobil va uning asosiy yuqori voltli batareya tizimi uchun 5 yil yoki 150 000 km gacha rasmiy zavod kafolati taqdim etiladi.',
    qRu: 'Какая гарантия предоставляется на автомобиль?',
    aRu: 'Официальный дилер предоставляет заводскую гарантию сроком до 5 лет или 150 000 км пробега, включая высоковольтную батарею и электропривод.'
  },
  {
    qUz: 'Avtokredit yoki lizing orqali xarid qilish mumkinmi?',
    aUz: 'Ha, hamkor banklar orqali 20% dan boshlab boshlangʻich toʻlov bilan 12 oydan 60 oygacha boʻlgan muddatga avtokredit va lizing dasturlari mavjud.',
    qRu: 'Можно ли купить автомобиль в кредит или лизинг?',
    aRu: 'Да, доступны программы автокредитования и лизинга через банки-партнёры с первоначальным взносом от 20% сроком от 12 до 60 месяцев.'
  }
];

// State
let currentLang = 'uz';
let currentCurrency = 'uzs';
let currentFilter = 'all';
let cmpIds = ['l6', 'l7', 'l9'];
let cfgState = {
  carId: 'l9',
  trimIdx: 0,
  extId: 'black',
  intId: 'cream'
};
let calcState = {
  price: 759900000,
  downPct: 30,
  term: 36,
  rate: 0.18
};

// Formatters
function formatUzs(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (currentLang === 'uz' ? ' soʻm' : ' сум');
}
function formatUsd(uzs) {
  const usd = Math.round(uzs / USD_RATE);
  return '$' + usd.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function formatPrimary(uzs) {
  return currentCurrency === 'uzs' ? formatUzs(uzs) : formatUsd(uzs);
}
function formatSecondary(uzs) {
  return currentCurrency === 'uzs' ? '≈ ' + formatUsd(uzs) : '≈ ' + formatUzs(uzs);
}

// Toast
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3800);
}

// Render Models Grid
function renderModels() {
  const grid = document.getElementById('modelsGrid');
  const filtered = CARS.filter(car => {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'erev' || currentFilter === 'bev') return car.category === currentFilter;
    return car.seatTag === currentFilter;
  });

  grid.innerHTML = filtered.map(car => `
    <article class="model-card">
      <div class="model-img-wrap">
        <span class="model-tag">${currentLang === 'uz' ? car.tag : car.tagRu}</span>
        <img src="${car.image}" alt="${car.name}" />
      </div>
      <div class="model-body">
        <div class="model-top">
          <h3 class="model-name">${car.name}</h3>
          <span class="model-seats">${car.seats} ${currentLang === 'uz' ? 'oʻrin' : 'мест'}</span>
        </div>
        <p class="model-desc">${currentLang === 'uz' ? car.descUz : car.descRu}</p>
        <div class="model-specs-row">
          <div class="ms-item">
            <span>${currentLang === 'uz' ? 'Quvvat' : 'Мощность'}</span>
            <strong>${car.power}</strong>
          </div>
          <div class="ms-item">
            <span>${currentLang === 'uz' ? 'Zaxira' : 'Запас хода'}</span>
            <strong>${car.range}</strong>
          </div>
          <div class="ms-item">
            <span>0–100</span>
            <strong>${car.accel}</strong>
          </div>
        </div>
        <div class="model-price-row">
          <span class="mp-uzs">${formatPrimary(car.basePriceUzs)} ${currentLang === 'uz' ? 'dan' : 'от'}</span>
          <span class="mp-usd">${formatSecondary(car.basePriceUzs)}</span>
        </div>
        <div class="model-actions">
          <button class="btn btn-dark-outline btn-sm" onclick="openCarModal('${car.id}')">
            ${currentLang === 'uz' ? 'Batafsil' : 'Подробнее'}
          </button>
          <button class="btn btn-primary btn-sm" onclick="selectInConfigurator('${car.id}')">
            ${currentLang === 'uz' ? 'Konfiguratsiya' : 'Собрать'}
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// Configurator Logic
function renderConfigurator() {
  const car = CARS.find(c => c.id === cfgState.carId) || CARS[0];
  if (cfgState.trimIdx >= car.trims.length) cfgState.trimIdx = 0;
  const trim = car.trims[cfgState.trimIdx];
  const ext = EXT_COLORS.find(e => e.id === cfgState.extId) || EXT_COLORS[0];
  const interior = INT_COLORS.find(i => i.id === cfgState.intId) || INT_COLORS[0];

  const totalUzs = car.basePriceUzs + trim.addUzs;

  const cfgImg = document.getElementById('cfgImage');
  cfgImg.src = car.image;
  cfgImg.style.filter = ext.filter || 'none';
  document.getElementById('cfgBadge').textContent = `${car.category.toUpperCase()} • ${car.seats} ${currentLang === 'uz' ? 'oʻrin' : 'мест'}`;
  document.getElementById('cfgTitle').textContent = `${car.name} ${trim.name}`;
  document.getElementById('cfgSubtitle').textContent = `${currentLang === 'uz' ? ext.nameUz : ext.nameRu} • ${currentLang === 'uz' ? interior.nameUz : interior.nameRu}`;
  document.getElementById('cfgPriceUzs').textContent = formatPrimary(totalUzs);
  document.getElementById('cfgPriceUsd').textContent = formatSecondary(totalUzs);

  // Model pills
  document.getElementById('cfgModelPills').innerHTML = CARS.map(c => `
    <button class="cfg-pill ${c.id === car.id ? 'active' : ''}" onclick="setCfgModel('${c.id}')">${c.name}</button>
  `).join('');

  // Trim pills
  document.getElementById('cfgTrimPills').innerHTML = car.trims.map((t, idx) => `
    <button class="cfg-pill ${idx === cfgState.trimIdx ? 'active' : ''}" onclick="setCfgTrim(${idx})">${t.name}</button>
  `).join('');

  // Ext swatches
  document.getElementById('cfgExtSwatches').innerHTML = EXT_COLORS.map(e => `
    <button class="swatch-btn ${e.id === ext.id ? 'active' : ''}" onclick="setCfgExt('${e.id}')">
      <span class="swatch-dot" style="background:${e.hex}"></span>
      <span>${currentLang === 'uz' ? e.nameUz : e.nameRu}</span>
    </button>
  `).join('');

  // Int swatches
  document.getElementById('cfgIntSwatches').innerHTML = INT_COLORS.map(i => `
    <button class="swatch-btn ${i.id === interior.id ? 'active' : ''}" onclick="setCfgInt('${i.id}')">
      <span class="swatch-dot" style="background:${i.hex}"></span>
      <span>${currentLang === 'uz' ? i.nameUz : i.nameRu}</span>
    </button>
  `).join('');
}

window.setCfgModel = (id) => { cfgState.carId = id; cfgState.trimIdx = 0; renderConfigurator(); };
window.setCfgTrim = (idx) => { cfgState.trimIdx = idx; renderConfigurator(); };
window.setCfgExt = (id) => { cfgState.extId = id; renderConfigurator(); };
window.setCfgInt = (id) => { cfgState.intId = id; renderConfigurator(); };

window.selectInConfigurator = (id) => {
  cfgState.carId = id;
  cfgState.trimIdx = 0;
  renderConfigurator();
  document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
};

// Modal Logic
window.setModalPhoto = (btn, src) => {
  const img = document.getElementById('modalPreviewImg');
  if (img) img.src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
};

window.openCarModal = (id) => {
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  const body = document.getElementById('modalBody');
  const photos = car.gallery && car.gallery.length ? car.gallery : [car.detailImage || car.image];
  body.innerHTML = `
    <img id="modalPreviewImg" src="${photos[0]}" alt="${car.name}" class="modal-img" />
    <div class="modal-thumbs">
      ${photos.map((src, idx) => `
        <button class="modal-thumb ${idx === 0 ? 'active' : ''}" type="button" onclick="setModalPhoto(this, '${src}')">
          <img src="${src}" alt="${car.name} ${idx + 1}" loading="lazy" />
        </button>
      `).join('')}
    </div>
    <h2>${car.name} — ${currentLang === 'uz' ? car.tag : car.tagRu}</h2>
    <p style="color:#646b78; margin-top:8px;">${currentLang === 'uz' ? car.descUz : car.descRu}</p>
    <div class="modal-specs-grid">
      <div class="modal-spec-item"><span>${currentLang === 'uz' ? 'Dvigatel quvvati' : 'Мощность'}</span><strong>${car.power}</strong></div>
      <div class="modal-spec-item"><span>${currentLang === 'uz' ? '0–100 km/soat' : 'Разгон 0–100'}</span><strong>${car.accel}</strong></div>
      <div class="modal-spec-item"><span>${currentLang === 'uz' ? 'Umumiy zaxira' : 'Общий запас хода'}</span><strong>${car.range}</strong></div>
      <div class="modal-spec-item"><span>${currentLang === 'uz' ? 'Elektrda yurish' : 'На электротяге'}</span><strong>${car.evRange}</strong></div>
      <div class="modal-spec-item"><span>${currentLang === 'uz' ? 'Batareya sigʻimi' : 'Батарея'}</span><strong>${car.battery}</strong></div>
      <div class="modal-spec-item"><span>${currentLang === 'uz' ? 'Uzatma turi' : 'Привод'}</span><strong>${car.drivetrain}</strong></div>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
      <div>
        <strong style="font-size:1.3rem;">${formatPrimary(car.basePriceUzs)}</strong>
        <span style="display:block; color:#646b78; font-size:0.85rem;">${formatSecondary(car.basePriceUzs)}</span>
      </div>
      <button class="btn btn-primary" onclick="closeModal(); selectInConfigurator('${car.id}');">
        ${currentLang === 'uz' ? 'Konfiguratorda ochish' : 'Открыть в конфигураторе'}
      </button>
    </div>
  `;
  document.getElementById('carModal').classList.add('open');
};

window.closeModal = () => {
  document.getElementById('carModal').classList.remove('open');
};

// Tech Tabs
let currentTech = 'erev';
const TECH_IMAGES = {
  erev: 'modellar/tech/erev.webp',
  cabin: 'modellar/tech/smart-space.webp',
  air: 'modellar/tech/air-suspension.webp',
  adas: 'modellar/tech/autopilot.webp'
};
function renderTech() {
  const data = TECH_CONTENT[currentTech][currentLang];
  const imgEl = document.getElementById('techVisualImg');
  if (imgEl && TECH_IMAGES[currentTech]) {
    imgEl.src = TECH_IMAGES[currentTech];
  }
  document.getElementById('techPanel').innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.desc}</p>
    <ul class="tech-points">
      ${data.points.map(pt => `<li>${pt}</li>`).join('')}
    </ul>
  `;
}

// Calculator Logic
function updateCalculator() {
  const downAmount = calcState.price * (calcState.downPct / 100);
  const loanAmount = calcState.price - downAmount;
  const monthlyRate = calcState.rate / 12;
  const n = calcState.term;
  const monthly = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);

  document.getElementById('calcPriceDisplay').textContent = formatPrimary(calcState.price);
  document.getElementById('calcDownDisplay').textContent = `${calcState.downPct}% (${formatPrimary(downAmount)})`;
  document.getElementById('calcTermDisplay').textContent = `${calcState.term} ${currentLang === 'uz' ? 'oy' : 'мес.'}`;
  document.getElementById('calcMonthlyDisplay').textContent = formatPrimary(monthly);
  document.getElementById('calcMonthlyUsd').textContent = `${formatSecondary(monthly)} / ${currentLang === 'uz' ? 'oy' : 'мес.'}`;
  document.getElementById('calcLoanSum').textContent = formatPrimary(loanAmount);
}

// Compare Table
function renderCompare() {
  const selects = ['cmpSelect1', 'cmpSelect2', 'cmpSelect3'];
  selects.forEach((selId, idx) => {
    const sel = document.getElementById(selId);
    if (!sel) return;
    sel.innerHTML = CARS.map(c => `<option value="${c.id}" ${c.id === cmpIds[idx] ? 'selected' : ''}>${c.name}</option>`).join('');
  });

  const selectedCars = cmpIds.map(id => CARS.find(c => c.id === id) || CARS[0]);
  const rows = [
    { label: currentLang === 'uz' ? 'Boshlangʻich narx' : 'Начальная цена', fn: c => `<strong>${formatPrimary(c.basePriceUzs)}</strong>` },
    { label: currentLang === 'uz' ? 'Turkum' : 'Тип', fn: c => c.category.toUpperCase() },
    { label: currentLang === 'uz' ? 'Oʻrindiqlar soni' : 'Места', fn: c => `${c.seats} ${currentLang === 'uz' ? 'ta' : 'мест'}` },
    { label: currentLang === 'uz' ? 'Quvvat' : 'Мощность', fn: c => c.power },
    { label: currentLang === 'uz' ? '0–100 km/soat' : 'Разгон 0–100', fn: c => c.accel },
    { label: currentLang === 'uz' ? 'Umumiy zaxira' : 'Общий запас хода', fn: c => c.range },
    { label: currentLang === 'uz' ? 'Elektrda yurish' : 'На электротяге', fn: c => c.evRange },
    { label: currentLang === 'uz' ? 'Batareya' : 'Батарея', fn: c => c.battery }
  ];

  const table = document.getElementById('compareTable');
  if (!table) return;
  table.innerHTML = `
    <thead>
      <tr>
        <th>${currentLang === 'uz' ? 'Koʻrsatkich' : 'Параметр'}</th>
        ${selectedCars.map(c => `<th><strong style="color:#111317;font-size:1.05rem;">${c.name}</strong></th>`).join('')}
      </tr>
    </thead>
    <tbody>
      ${rows.map(r => `
        <tr>
          <th>${r.label}</th>
          ${selectedCars.map(c => `<td>${r.fn(c)}</td>`).join('')}
        </tr>
      `).join('')}
    </tbody>
  `;
}

// FAQ Accordion
function renderFaq() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}">
      <button class="faq-q" type="button">
        <span>${currentLang === 'uz' ? item.qUz : item.qRu}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-a">
        <p>${currentLang === 'uz' ? item.aUz : item.aRu}</p>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.faq-item');
      parent.classList.toggle('open');
    });
  });
}

// Language Switch
function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) {
      el.innerHTML = I18N[lang][key];
    }
  });
  renderModels();
  renderInStock();
  renderCompare();
  renderConfigurator();
  renderTech();
  updateSavings();
  updateCalculator();
  updateTradeIn();
  renderReviews();
  renderFaq();

  const nameInput = document.getElementById('leadName');
  const noteInput = document.getElementById('leadNote');
  if (nameInput) nameInput.placeholder = currentLang === 'uz' ? 'Masalan: Jasurbek Alimov' : 'Например: Жасурбек Алимов';
  if (noteInput) noteInput.placeholder = currentLang === 'uz' ? 'Komplektatsiya yoki kredit haqida savolingiz...' : 'Ваш вопрос по комплектации или кредиту...';
}

// In-Stock Showroom Inventory
function renderInStock() {
  const grid = document.getElementById('instockGrid');
  if (!grid) return;
  const list = IN_STOCK.filter(item => currentStockFilter === 'all' || item.status === currentStockFilter);
  grid.innerHTML = list.map(item => `
    <article class="stock-card">
      <div class="stock-img">
        <span class="stock-status ${item.status}">
          ${item.status === 'ready'
            ? (currentLang === 'uz' ? 'Shourumda tayyor' : 'В наличии')
            : (currentLang === 'uz' ? 'Yoʻlda (7 kun)' : 'В пути (7 дней)')}
        </span>
        <img src="${item.image}" alt="${item.model}" />
      </div>
      <div class="stock-body">
        <h3>${item.model}</h3>
        <div class="stock-meta">${currentLang === 'uz' ? item.colorUz : item.colorRu} • ${item.vin}</div>
        <div class="stock-price">${formatPrimary(item.priceUzs)}</div>
        <button class="btn btn-primary btn-sm" onclick="bookStockCar('${item.id}')">
          ${currentLang === 'uz' ? 'Band qilish (Bron)' : 'Забронировать'}
        </button>
      </div>
    </article>
  `).join('');
}

window.bookStockCar = (id) => {
  const item = IN_STOCK.find(s => s.id === id);
  if (!item) return;
  document.getElementById('leadModel').value = item.model.split(' ').slice(0, 2).join(' ');
  document.getElementById('leadNote').value = currentLang === 'uz'
    ? `Bron soʻrovi: ${item.model} (${item.colorUz}, ${item.vin})`
    : `Бронь: ${item.model} (${item.colorRu}, ${item.vin})`;
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  showToast(currentLang === 'uz'
    ? `${item.model} bron qilish uchun tanlandi!`
    : `${item.model} выбран для бронирования!`);
};

// Fuel Savings Calculator
function updateSavings() {
  const rangeEl = document.getElementById('savKmRange');
  if (!rangeEl) return;
  const kmPerDay = Number(rangeEl.value);
  const petrolCostPer100 = 14 * 12500; // 14L AI-95 * 12,500 UZS
  const erevCostPer100 = 22 * 450; // 22 kWh * 450 UZS (home charging)
  const dailySave = ((kmPerDay / 100) * (petrolCostPer100 - erevCostPer100));
  const monthlySave = dailySave * 30;
  const yearlySave = dailySave * 365;
  const fiveYearSave = yearlySave * 5;

  document.getElementById('savKmDisplay').textContent = `${kmPerDay} km / ${currentLang === 'uz' ? 'kun' : 'день'}`;
  document.getElementById('savMonthVal').textContent = formatPrimary(monthlySave);
  document.getElementById('savYearVal').textContent = formatPrimary(yearlySave);
  document.getElementById('sav5YearVal').textContent = formatPrimary(fiveYearSave);
}

// Customer Reviews
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.innerHTML = REVIEWS.map(r => `
    <article class="review-card">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">“${currentLang === 'uz' ? r.textUz : r.textRu}”</p>
      <div class="review-author">
        <strong>${r.name}</strong>
        <span>${currentLang === 'uz' ? r.cityUz : r.cityRu}</span>
      </div>
    </article>
  `).join('');
}

// Trade-In Estimator
function updateTradeIn() {
  const brandEl = document.getElementById('tiBrand');
  const yearEl = document.getElementById('tiYear');
  const condEl = document.getElementById('tiCond');
  if (!brandEl || !yearEl || !condEl) return;

  const est = Number(brandEl.value) * Number(yearEl.value) * Number(condEl.value);
  document.getElementById('tiEstPrice').textContent = formatPrimary(est);
  document.getElementById('tiEstUsd').textContent = formatSecondary(est);
}

// Leads Management (localStorage)
function getLeads() {
  try {
    return JSON.parse(localStorage.getItem('liauto_leads') || '[]');
  } catch {
    return [];
  }
}

function updateLeadsCount() {
  const el = document.getElementById('leadsCount');
  if (el) el.textContent = getLeads().length;
}

window.deleteLead = (idx) => {
  const leads = getLeads();
  leads.splice(idx, 1);
  localStorage.setItem('liauto_leads', JSON.stringify(leads));
  updateLeadsCount();
  openLeadsModal();
};

window.clearAllLeads = () => {
  localStorage.removeItem('liauto_leads');
  updateLeadsCount();
  openLeadsModal();
};

window.openLeadsModal = () => {
  const leads = getLeads();
  const body = document.getElementById('modalBody');
  const title = currentLang === 'uz' ? 'Yuborilgan arizalar' : 'Отправленные заявки';
  const emptyText = currentLang === 'uz'
    ? 'Hozircha arizalar yoʻq. Test-drayv yoki buyurtma formasini toʻldiring.'
    : 'Пока нет заявок. Заполните форму тест-драйва или заказа.';

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; gap:12px;">
      <h2>${title} (${leads.length})</h2>
      ${leads.length > 0 ? `<button class="btn btn-dark-outline btn-sm" onclick="clearAllLeads()">${currentLang === 'uz' ? 'Barchasini tozalash' : 'Очистить все'}</button>` : ''}
    </div>
    ${leads.length === 0 ? `<p style="color:#646b78;">${emptyText}</p>` : `
      <div style="display:grid; gap:12px;">
        ${leads.map((l, i) => `
          <div style="background:#f4f5f7; padding:14px 16px; border-radius:12px; display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
            <div>
              <strong>${l.name}</strong> — <span style="color:#b38656; font-weight:600;">${l.model}</span>
              <div style="font-size:0.86rem; color:#646b78; margin-top:4px;">${l.phone}${l.date ? ' • ' + l.date : ''}</div>
              ${l.note ? `<div style="font-size:0.84rem; margin-top:4px;">${l.note}</div>` : ''}
            </div>
            <button class="btn btn-dark-outline btn-sm" onclick="deleteLead(${i})">✕</button>
          </div>
        `).join('')}
      </div>
    `}
  `;
  document.getElementById('carModal').classList.add('open');
};

// Init Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Currency buttons
  document.querySelectorAll('.curr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCurrency = btn.dataset.curr;
      document.querySelectorAll('.curr-btn').forEach(b => b.classList.toggle('active', b.dataset.curr === currentCurrency));
      renderModels();
      renderInStock();
      renderCompare();
      renderConfigurator();
      updateSavings();
      updateCalculator();
      updateTradeIn();
    });
  });

  // Compare selectors
  ['cmpSelect1', 'cmpSelect2', 'cmpSelect3'].forEach((id, idx) => {
    document.getElementById(id).addEventListener('change', (e) => {
      cmpIds[idx] = e.target.value;
      renderCompare();
    });
  });

  // Hero background slideshow (official slides 1..5)
  const heroImg = document.getElementById('heroSlideImg');
  if (heroImg) {
    let slideIdx = 1;
    setInterval(() => {
      slideIdx = (slideIdx % 5) + 1;
      heroImg.src = `modellar/slides/slide-${slideIdx}.webp`;
    }, 5500);
  }

  // Sticky header scroll effect
  const headerEl = document.getElementById('header');
  window.addEventListener('scroll', () => {
    headerEl.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile nav
  const navMenu = document.getElementById('navMenu');
  document.getElementById('mobileToggle').addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  // Model filters
  document.querySelectorAll('#modelFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#modelFilters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderModels();
    });
  });

  // Tech tabs
  document.querySelectorAll('#techTabs .tech-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#techTabs .tech-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTech = btn.dataset.tech;
      renderTech();
    });
  });

  // Calculator sliders
  document.getElementById('calcPriceRange').addEventListener('input', (e) => {
    calcState.price = Number(e.target.value);
    updateCalculator();
  });
  document.getElementById('calcDownRange').addEventListener('input', (e) => {
    calcState.downPct = Number(e.target.value);
    updateCalculator();
  });
  document.querySelectorAll('#calcTermPills .term-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#calcTermPills .term-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      calcState.term = Number(btn.dataset.term);
      updateCalculator();
    });
  });

  // My Leads button
  const myLeadsBtn = document.getElementById('myLeadsBtn');
  if (myLeadsBtn) {
    myLeadsBtn.addEventListener('click', openLeadsModal);
  }

  // Calculator apply button -> pre-fill form
  const calcApplyBtn = document.getElementById('calcApplyBtn');
  if (calcApplyBtn) {
    calcApplyBtn.addEventListener('click', () => {
      const monthlyText = document.getElementById('calcMonthlyDisplay').textContent;
      document.getElementById('leadNote').value = currentLang === 'uz'
        ? `Kredit soʻrovi: Narxi ${formatPrimary(calcState.price)}, boshlangʻich ${calcState.downPct}%, muddat ${calcState.term} oy, oylik toʻlov ${monthlyText}.`
        : `Заявка на кредит: Цена ${formatPrimary(calcState.price)}, взнос ${calcState.downPct}%, срок ${calcState.term} мес., платёж ${monthlyText}.`;
      showToast(currentLang === 'uz'
        ? 'Kredit hisob-kitobi arizaga qoʻshildi!'
        : 'Расчёт кредита добавлен в заявку!');
    });
  }

  // Configurator order button -> pre-fill form
  document.getElementById('cfgOrderBtn').addEventListener('click', () => {
    const car = CARS.find(c => c.id === cfgState.carId);
    const trim = car.trims[cfgState.trimIdx];
    const ext = EXT_COLORS.find(e => e.id === cfgState.extId);
    document.getElementById('leadModel').value = car.name;
    document.getElementById('leadNote').value = `${car.name} ${trim.name} (${currentLang === 'uz' ? ext.nameUz : ext.nameRu})`;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    showToast(currentLang === 'uz'
      ? 'Komplektatsiya arizaga qoʻshildi. Maʼlumotlaringizni kiriting!'
      : 'Комплектация добавлена в заявку. Введите ваши данные!');
  });

  // Modal close
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('carModal').addEventListener('click', (e) => {
    if (e.target.id === 'carModal') closeModal();
  });

  // Test Drive form submit
  document.getElementById('testDriveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('leadName').value.trim();
    const phone = document.getElementById('leadPhone').value.trim();
    const model = document.getElementById('leadModel').value;
    const date = document.getElementById('leadDate').value;
    const note = document.getElementById('leadNote').value.trim();
    const saved = getLeads();
    saved.push({ name, phone, model, date, note, createdAt: new Date().toISOString() });
    localStorage.setItem('liauto_leads', JSON.stringify(saved));
    updateLeadsCount();
    showToast(currentLang === 'uz'
      ? `Rahmat, ${name}! ${model} boʻyicha arizangiz qabul qilindi.`
      : `Спасибо, ${name}! Ваша заявка на ${model} принята.`);
    e.target.reset();
  });

  // Trade-In listeners
  ['tiBrand', 'tiYear', 'tiCond'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updateTradeIn);
  });
  const tiApplyBtn = document.getElementById('tiApplyBtn');
  if (tiApplyBtn) {
    tiApplyBtn.addEventListener('click', () => {
      const brandSelect = document.getElementById('tiBrand');
      const carName = brandSelect.options[brandSelect.selectedIndex].text;
      const estText = document.getElementById('tiEstPrice').textContent;
      document.getElementById('leadNote').value = currentLang === 'uz'
        ? `Trade-In soʻrovi: ${carName}, taxminiy bahosi ${estText}.`
        : `Заявка Trade-In: ${carName}, ориентировочная оценка ${estText}.`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      showToast(currentLang === 'uz'
        ? 'Trade-In maʼlumotlari arizaga qoʻshildi!'
        : 'Данные Trade-In добавлены в заявку!');
    });
  }

  // Concierge FAB toggle
  const concierge = document.getElementById('concierge');
  const conciergeFab = document.getElementById('conciergeFab');
  if (concierge && conciergeFab) {
    conciergeFab.addEventListener('click', () => concierge.classList.toggle('open'));
    concierge.querySelectorAll('.concierge-item').forEach(item => {
      item.addEventListener('click', () => concierge.classList.remove('open'));
    });
  }

  // Stock filters
  document.querySelectorAll('#stockFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#stockFilters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentStockFilter = btn.dataset.sfilter;
      renderInStock();
    });
  });

  // Fuel savings slider
  const savKmRange = document.getElementById('savKmRange');
  if (savKmRange) {
    savKmRange.addEventListener('input', updateSavings);
  }

  // Initial render
  updateLeadsCount();
  renderModels();
  renderInStock();
  renderCompare();
  renderConfigurator();
  renderTech();
  updateSavings();
  updateCalculator();
  updateTradeIn();
  renderReviews();
  renderFaq();

  const nameInput = document.getElementById('leadName');
  const noteInput = document.getElementById('leadNote');
  if (nameInput) nameInput.placeholder = currentLang === 'uz' ? 'Masalan: Jasurbek Alimov' : 'Например: Жасурбек Алимов';
  if (noteInput) noteInput.placeholder = currentLang === 'uz' ? 'Komplektatsiya yoki kredit haqida savolingiz...' : 'Ваш вопрос по комплектации или кредиту...';
});
