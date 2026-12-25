/** O'zbekcha matnlar. `Dict` tipi shundan olinadi, RU va EN unga mos bo'lishi shart. */
const uz = {
  nav: {
    home: 'Bosh sahifa',
    services: 'Xizmatlar',
    work: 'Portfolio',
    pricing: 'Narxlar',
    contact: 'Aloqa',
    cta: 'Buyurtma berish',
    call: 'Qo‘ng‘iroq',
    telegram: 'Telegram',
    menu: 'Menyu',
    close: 'Yopish',
    lang: 'Til',
    skip: 'Asosiy matnga o‘tish'
  },
  hero: {
    title: 'Sotadigan sayt yaratamiz',
    lead: 'Toshkentda sayt, internet-do‘kon, CRM va mobil ilova ishlab chiqamiz. Narx va muddat shartnomada yoziladi.',
    cta: 'Loyihani muhokama qilish',
    strip: 'Biz qilgan saytlar'
  },
  work: {
    title: 'Ishlarimiz',
    lead: 'Har biri haqiqiy biznes uchun qilingan. Ko‘pini hozir ochib ko‘rishingiz mumkin.',
    all: 'Barcha loyihalar',
    open: 'Saytni ochish',
    about: 'Loyiha haqida',
    stack: 'Texnologiyalar',
    year: 'Yil',
    type: 'Yo‘nalish',
    others: 'Boshqa loyihalar',
    order: 'Shunga o‘xshash loyiha kerak',
    screen: 'ekran',
    filters: { all: 'Hammasi', web: 'Saytlar', ecommerce: 'Do‘konlar', crm: 'CRM va bron', education: 'Ta’lim' }
  },
  services: {
    title: 'Xizmatlar',
    lead: 'Bitta sahifadan to‘liq tizimgacha. Nima kerakligini bilmasangiz, qo‘ng‘iroq qiling, birga aniqlaymiz.',
    price: 'Narxi',
    term: 'Muddati',
    includes: 'Nimalar kiradi',
    forWho: 'Kimga kerak',
    cases: 'Shu yo‘nalishdagi ishlarimiz',
    other: 'Boshqa xizmatlar',
    more: 'Batafsil'
  },
  process: {
    title: 'Narx, muddat va javobgarlik shartnomada yoziladi',
    lead: '5 yildan ortiq ishlaymiz, 40 dan ortiq loyiha topshirganmiz. Muddatni biz buzsak, kompensatsiya to‘laymiz.',
    steps: [
      { t: 'Tahlil', d: 'Biznesingiz, raqobatchilar va mijozlaringizni o‘rganamiz. Texnik topshiriq va reja tuzamiz.' },
      { t: 'Dizayn', d: 'Brendingizga mos dizayn chizamiz. Siz tasdiqlaguningizcha ustida ishlaymiz.' },
      { t: 'Dasturlash', d: 'Saytni quramiz va har hafta nima tayyor bo‘lganini ko‘rsatamiz.' },
      { t: 'Ishga tushirish', d: 'Tekshiramiz, domen, hosting va SEO ni sozlaymiz. Keyin ham qo‘llab-quvvatlaymiz.' }
    ]
  },
  pricing: {
    title: 'Narxlar',
    lead: 'Yashirin to‘lov yo‘q. Aniq summa texnik topshiriqdan keyin shartnomada belgilanadi.',
    popular: 'Ko‘p tanlanadi',
    choose: 'Tanlash',
    note: 'Qo‘llab-quvvatlash muddati tugagach, xohlasangiz, oyiga 500 ming so‘mga davom etamiz: hosting, zaxira nusxa, xavfsizlik yangilanishlari va kichik o‘zgartirishlar.',
    plans: [
      {
        id: 'start',
        name: 'Start',
        price: '1,5 mln',
        unit: 'so‘mdan',
        term: '3–5 ish kuni',
        desc: 'Shaxsiy brend yoki kichik biznes uchun bitta sahifa.',
        features: ['Landing, 1 sahifa', 'Telefonga to‘liq moslash', 'Arizalar Telegram yoki emailga tushadi', '1 oy texnik yordam']
      },
      {
        id: 'growth',
        name: 'Growth',
        price: '4,5 mln',
        unit: 'so‘mdan',
        term: '2–3 hafta',
        desc: 'O‘sayotgan kompaniya uchun to‘liq sayt.',
        features: ['Korporativ sayt, 5 va undan ortiq sahifa', 'Boshqaruv paneli (CMS)', 'SEO va tezlik optimizatsiyasi', 'Domen va hosting birinchi yil bizdan', '3 oy texnik yordam']
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: '9 mln',
        unit: 'so‘mdan',
        term: '1–2 oy',
        desc: 'Internet-do‘kon, CRM va murakkab tizimlar uchun.',
        features: ['Internet-do‘kon yoki katalog', 'Payme va Click to‘lovlari', 'CRM yoki ERP bilan ulash', 'O‘zbek, rus va ingliz tillari', 'Domen va hosting birinchi yil bizdan', '6 oy shaxsiy menejer']
      }
    ]
  },
  faq: {
    title: 'Savollar',
    items: [
      { q: 'Sayt qancha vaqtda tayyor bo‘ladi?', a: 'Landing 3–5 ish kunida, korporativ sayt 2–3 haftada, CRM yoki internet-do‘kon 1–2 oyda tayyor bo‘ladi. Aniq muddat texnik topshiriqdan keyin shartnomada yoziladi.' },
      { q: 'To‘lov qanday qilinadi?', a: 'Odatda 50% ish boshida, 50% topshirilganda. Yirik loyihada to‘lov bosqichlarga bo‘linadi. Naqd, karta yoki bank hisobiga o‘tkazish mumkin.' },
      { q: 'Domen va hosting kimdan?', a: 'Growth va Enterprise tariflarida birinchi yil domen va hosting bizdan. Keyingi yillarda uzaytirish va sozlashda yordam beramiz.' },
      { q: 'Sayt Google’da chiqadimi?', a: 'Ha. Har bir sayt meta-teglar, sitemap va tezlik sozlamalari bilan topshiriladi. Growth va Enterprise tariflariga chuqurroq SEO ham kiradi.' },
      { q: 'Saytga o‘zim o‘zgartirish kirita olamanmi?', a: 'Growth va Enterprise tariflarida matn, rasm va yangiliklarni boshqaruv panelidan o‘zingiz almashtirasiz. Murakkabroq o‘zgarishni biz qilamiz.' }
    ]
  },
  contact: {
    title: 'Loyihangiz haqida gaplashamiz',
    lead: 'Raqamingizni qoldiring. Ish vaqtida 15 daqiqa ichida qo‘ng‘iroq qilamiz, narx va muddatni aytamiz. Maslahat bepul.',
    hours: 'Dushanbadan shanbagacha, 9:00–19:00',
    address: 'Toshkent, Yashnobod tumani',
    name: 'Ismingiz',
    phone: 'Telefon raqamingiz',
    need: 'Nima kerak?',
    unsure: 'Hali aniq emas',
    message: 'Izoh',
    optional: 'ixtiyoriy',
    planPrefix: 'Tarif',
    refPrefix: 'Shunga o‘xshash loyiha',
    send: 'Yuborish',
    sending: 'Yuborilmoqda',
    ok: 'Arizangiz keldi',
    okText: 'Tez orada qo‘ng‘iroq qilamiz. Kutishni xohlamasangiz, o‘zingiz qo‘ng‘iroq qiling:',
    errName: 'Ismingizni yozing',
    errPhone: 'Raqamni to‘liq yozing: +998 va 9 ta raqam',
    err: 'Ariza yuborilmadi. Qayta urinib ko‘ring yoki qo‘ng‘iroq qiling:'
  },
  footer: {
    desc: 'Toshkentdagi veb-studiya. Sayt, internet-do‘kon, CRM va mobil ilovalar.',
    pages: 'Sahifalar',
    contact: 'Aloqa',
    edu: 'O‘quv markazlari uchun'
  },
  meta: {
    home: {
      title: 'Sayt yaratish Toshkentda, narxi 1,5 mln so‘mdan | Webleaders',
      description: 'Toshkentda sayt, internet-do‘kon, CRM va mobil ilova yaratamiz. Landing 3–5 ish kunida, narxi 1,5 mln so‘mdan. Muddat shartnomada. +998 20 012 77 07'
    },
    services: {
      title: 'Xizmatlar: sayt, internet-do‘kon, CRM, mobil ilova | Webleaders',
      description: 'Webleaders xizmatlari: sayt yaratish, internet-do‘kon, CRM va ERP, mobil ilova, SEO va texnik yordam. Har birining narxi, muddati va tarkibi.'
    },
    work: {
      title: 'Portfolio: biz yaratgan saytlar va tizimlar | Webleaders',
      description: 'Oloy Meva, Hilal Edu, ToyBron, Lutsente va boshqa loyihalar. Webleaders yaratgan saytlar, internet-do‘konlar va CRM tizimlar.'
    },
    pricing: {
      title: 'Sayt yaratish narxi 2026: 1,5 mln so‘mdan | Webleaders',
      description: 'Landing 1,5 mln, korporativ sayt 4,5 mln, internet-do‘kon va CRM 9 mln so‘mdan. Har bir tarifga nima kirishi va qancha vaqt ketishi.'
    },
    contact: {
      title: 'Aloqa va buyurtma berish | Webleaders',
      description: 'Webleaders bilan bog‘lanish: +998 20 012 77 07, Telegram @webleadersuz. Toshkent, Yashnobod tumani. Dushanbadan shanbagacha, 9:00–19:00.'
    }
  }
}

export type Dict = typeof uz
export default uz
