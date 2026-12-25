export type Lang = 'UZ' | 'RU' | 'EN'
export type LocalizedText = Record<Lang, string>

export interface Project {
  slug: string
  name: string
  category: LocalizedText
  desc: LocalizedText
  longDesc: LocalizedText
  tech: string[]
  images: string[]
  url?: string
  year: number
  featured?: boolean
  /** Portfolio kartasi rangi: mijoz brendidan olinadi. Berilmasa yashil. */
  color?: { bg: string; fg: string }
}


export const staticProjects: Project[] = [
  // {
  //   slug: 'biohill',
  //   name: '',
  //   category: {
  //     UZ: 'Ta’lim LMS Platformasi',
  //     RU: 'Образовательная LMS-платформа',
  //     EN: 'Educational LMS Platform'
  //   },
  //   desc: {
  //     UZ: 'Yuqori yuklamalarga chidamli, ta’lim jarayonlarini raqamlashtiruvchi kompleks ta’lim platformasi.',
  //     RU: 'Устойчивая к высоким нагрузкам комплексная образовательная платформа, цифровизирующая учебный процесс.',
  //     EN: 'Highly scalable educational LMS engineered to digitalize academic operations at scale.'
  //   },
  //   longDesc: {
  //     UZ: 'Hilal Edu — Toshkentdagi professional turk tili markazi uchun yaratilgan zamonaviy ta’lim platformasi. Kurslar katalogi, onlayn ro‘yxatdan o‘tish, daraja testlari va SEO-optimallashtirilgan kontent arxitekturasi orqali markaz organik trafikni bir necha barobar oshirdi. Sayt Next.js asosida qurilgan bo‘lib, Google PageSpeed’da yuqori ball bilan ishlaydi.',
  //     RU: 'Hilal Edu — современная образовательная платформа для профессионального центра турецкого языка в Ташкенте. Каталог курсов, онлайн-запись, тесты уровня и SEO-оптимизированная контентная архитектура позволили центру кратно увеличить органический трафик. Сайт построен на Next.js и показывает высокие баллы в Google PageSpeed.',
  //     EN: 'Hilal Edu is a modern educational platform for a professional Turkish language center in Tashkent. A course catalog, online enrollment, level tests and SEO-optimized content architecture multiplied the center\'s organic traffic. Built with Next.js, it scores high on Google PageSpeed.'
  //   },
  //   tech: ['Next.js', 'SEO', 'Shadcn UI', 'Tailwind CSS'],
  //   images: ['/projects/biohill.webp', '/projects/biohill2.webp', '/projects/biohill4.webp', '/projects/biohill4.webp', '/projects/biohill5.webp'],
  //   url: 'https://biohill.uz',
  //   year: 2026,
  //   featured: true
  // },
  {
    slug: 'oloymeva',
    name: 'Oloy Meva',
    category: {
      UZ: 'Internet-do‘kon',
      RU: 'Интернет-магазин',
      EN: 'E-commerce store'
    },
    desc: {
      UZ: 'Oloy bozoridagi meva do‘koni uchun onlayn vitrina: savat tanlanadi, buyurtma do‘kon egasining Telegram’iga tushadi.',
      RU: 'Онлайн-витрина фруктовой лавки на Алайском базаре: клиент выбирает корзину, заказ приходит владельцу в Telegram.',
      EN: 'An online storefront for a fruit shop at Alay Bazaar in Tashkent. Customers pick a basket and the order lands in the owner’s Telegram.'
    },
    longDesc: {
      UZ: 'Oloy Meva Toshkentdagi Oloy bozorida meva va sovg‘a savatlari sotadi. Mijoz savatni suratiga qarab tanlaydi, narx bo‘yicha saralaydi va ismi bilan raqamini qoldiradi. Buyurtma bazaga yoziladi va do‘kon egasiga Telegram orqali keladi. Narx, chegirma, aksiya va yangi mahsulotni egasi telefonidan o‘zgartiradi, suratning foni avtomatik olib tashlanadi. Dizaynda atlas naqshi va katta narx yozuvlari ishlatilgan, tungi rejim ham bor.',
      RU: 'Oloy Meva продаёт фрукты и подарочные корзины на Алайском базаре в Ташкенте. Клиент выбирает корзину по фото, фильтрует по цене и оставляет имя и номер. Заказ сохраняется в базе и приходит владельцу в Telegram. Цены, скидки, акции и новые товары владелец меняет с телефона, фон на фото убирается автоматически. В дизайне узор атласа и крупные цены, есть и ночной режим.',
      EN: 'Oloy Meva sells fruit and gift baskets at Alay Bazaar in Tashkent. Customers choose a basket by photo, filter by price and leave a name and number. The order is saved and sent to the owner in Telegram. The owner changes prices, discounts, promotions and products from a phone, and photo backgrounds are removed automatically. The design uses an atlas silk pattern and oversized prices, with a night mode.'
    },
    tech: ['Next.js', 'PostgreSQL', 'Drizzle ORM', 'Telegram Bot'],
    images: ['/projects/oloymeva1.webp', '/projects/oloymeva2.webp', '/projects/oloymeva3.webp', '/projects/oloymeva4.webp'],
    url: 'https://oloymeva.uz',
    year: 2026,
    featured: true,
    color: { bg: '#15603f', fg: '#fbf3e4' }
  },
  {
    slug: 'hilaledu',
    name: 'Hilal Edu',
    category: {
      UZ: 'Ta’lim platformasi (LMS)',
      RU: 'Образовательная LMS-платформа',
      EN: 'Educational LMS platform'
    },
    desc: {
      UZ: 'Toshkentdagi turk tili markazi sayti: kurslar katalogi, onlayn yozilish va daraja testlari.',
      RU: 'Сайт центра турецкого языка в Ташкенте: каталог курсов, онлайн-запись и тесты уровня.',
      EN: 'A website for a Turkish language center in Tashkent, with a course catalog, online enrollment and level tests.'
    },
    longDesc: {
      UZ: 'Hilal Edu — Toshkentdagi professional turk tili markazi uchun yaratilgan zamonaviy ta’lim platformasi. Kurslar katalogi, onlayn ro‘yxatdan o‘tish, daraja testlari va SEO-optimallashtirilgan kontent arxitekturasi orqali markaz organik trafikni bir necha barobar oshirdi. Sayt Next.js asosida qurilgan bo‘lib, Google PageSpeed’da yuqori ball bilan ishlaydi.',
      RU: 'Hilal Edu — современная образовательная платформа для профессионального центра турецкого языка в Ташкенте. Каталог курсов, онлайн-запись, тесты уровня и SEO-оптимизированная контентная архитектура позволили центру кратно увеличить органический трафик. Сайт построен на Next.js и показывает высокие баллы в Google PageSpeed.',
      EN: 'Hilal Edu is a modern educational platform for a professional Turkish language center in Tashkent. A course catalog, online enrollment, level tests and SEO-optimized content architecture multiplied the center\'s organic traffic. Built with Next.js, it scores high on Google PageSpeed.'
    },
    tech: ['Next.js', 'SEO', 'Shadcn UI', 'Tailwind CSS'],
    images: ['/projects/hilal1.webp', '/projects/hilal2.webp', '/projects/hilal3.webp', '/projects/hilal4.webp'],
    url: 'https://hilaledu.uz',
    year: 2026,
    color: { bg: '#cdf1e6', fg: '#06281a' },
    featured: true
  },
  {
    slug: 'toybron',
    name: 'ToyBron AI Ecosystem',
    category: {
      UZ: 'Marketpleys va CRM',
      RU: 'Маркетплейс и CRM',
      EN: 'Marketplace and CRM'
    },
    desc: {
      UZ: 'To‘yxonalar va tadbir xizmatlari uchun AI-platforma: bron, narxlar, moliya va mijozlar bitta tizimda.',
      RU: 'AI-платформа для банкетных залов и event-услуг: бронирование, цены, финансы и клиенты в одной системе.',
      EN: 'An AI platform for banquet halls and event services: booking, pricing, finance and clients in one system.'
    },
    longDesc: {
      UZ: 'ToyBron — to‘yxonalar va tadbir xizmatlari bozorini raqamlashtiruvchi AI-ekotizim. Platformada bron qilish, narxlash, moliyaviy hisobot va mijozlar bilan ishlash jarayonlari yagona Super-CRM ichida avtomatlashtirilgan. Sun’iy intellekt tavsiyalar tizimi mijozga eng mos to‘yxonani tanlashda yordam beradi, biznes egalariga esa bandlik prognozi va daromad analitikasini taqdim etadi.',
      RU: 'ToyBron — AI-экосистема, цифровизирующая рынок банкетных залов и event-услуг. Бронирование, ценообразование, финансовая отчётность и работа с клиентами автоматизированы в едином Super-CRM. Рекомендательная система на базе ИИ помогает клиентам выбрать подходящий зал, а владельцам бизнеса даёт прогноз загрузки и аналитику доходов.',
      EN: 'ToyBron is an AI ecosystem digitalizing the banquet hall and event services market. Booking, pricing, financial reporting and client management are automated within a single Super-CRM. An AI recommendation engine helps clients pick the right venue while giving business owners occupancy forecasts and revenue analytics.'
    },
    tech: ['Next.js 16', 'AI / ML', 'Big Data', 'PostgreSQL', 'Telegram Bot'],
    images: ['/projects/toybron1.webp', '/projects/toybron2.webp', '/projects/toybron3.webp', '/projects/toybron4.webp'],
    url: 'https://toybron.vercel.app/',
    year: 2026,
    color: { bg: '#151c2f', fg: '#ffffff' },
    featured: true
  },
  {
    slug: 'lutsente',
    name: 'Lutsente',
    category: {
      UZ: 'Korporativ sayt',
      RU: 'Корпоративный сайт',
      EN: 'Corporate website'
    },
    desc: {
      UZ: 'Biznesga Wi-Fi marketing va analitika xizmatini beradigan kompaniyaning uch tilli sayti.',
      RU: 'Трёхъязычный сайт компании, которая предлагает бизнесу Wi-Fi-маркетинг и аналитику.',
      EN: 'A three-language website for a company offering Wi-Fi marketing and analytics to businesses.'
    },
    longDesc: {
      UZ: 'Lutsente — biznes uchun Wi-Fi marketing va analitika xizmatlarini taqdim etuvchi kompaniyaning korporativ sayti. Mahsulot taqdimoti, uch tilli kontent boshqaruvi va zamonaviy animatsiyalar bilan brend nufuzini raqamli muhitda mustahkamlaydi. Framer Motion asosidagi silliq o‘tishlar va premium UI foydalanuvchini xizmat buyurtma qilishga yo‘naltiradi.',
      RU: 'Lutsente — корпоративный сайт компании, предоставляющей услуги Wi-Fi маркетинга и аналитики для бизнеса. Презентация продукта, трёхъязычное управление контентом и современные анимации укрепляют авторитет бренда в цифровой среде. Плавные переходы на Framer Motion и премиальный UI ведут пользователя к заказу услуги.',
      EN: 'Lutsente is the corporate website of a Wi-Fi marketing and analytics company. Product presentation, trilingual content management and modern animations strengthen the brand\'s digital authority. Smooth Framer Motion transitions and a premium UI guide users toward ordering the service.'
    },
    tech: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'i18n'],
    images: ['/projects/lutsente1.webp', '/projects/lutsente2.webp', '/projects/lutsente3.webp', '/projects/lutsente4.webp'],
    url: 'https://lutsente.uz',
    year: 2026,
    color: { bg: '#6a28e0', fg: '#ffffff' },
    featured: true
  },
  {
    slug: 'adizone',
    name: 'Adizone Education',
    category: {
      UZ: 'Ta’lim platformasi',
      RU: 'Образовательная платформа',
      EN: 'Educational platform'
    },
    desc: {
      UZ: 'Turk tili va abituriyentlar markazi uchun sayt, CRM va Telegram-bot. Arizalar tizimga o‘zi tushadi.',
      RU: 'Сайт, CRM и Telegram-бот для центра турецкого языка и подготовки абитуриентов. Заявки сами попадают в систему.',
      EN: 'A website, CRM and Telegram bot for a Turkish language and university-prep center. Applications go straight into the system.'
    },
    longDesc: {
      UZ: 'Adizone — Toshkentdagi professional turk tili va abituriyentlar markazi uchun raqamli platforma. Kurslar, o‘qituvchilar va natijalar taqdimoti bilan birga, ichki boshqaruv uchun CRM va Telegram bot integratsiyasi joriy qilingan. Ariza oqimi avtomatlashtirilib, administratsiya yuki sezilarli kamaytirildi.',
      RU: 'Adizone — цифровая платформа профессионального центра турецкого языка и абитуриентов в Ташкенте. Наряду с презентацией курсов, преподавателей и результатов, внедрены CRM и интеграция с Telegram-ботом для внутреннего управления. Поток заявок автоматизирован, нагрузка на администрацию заметно снижена.',
      EN: 'Adizone is the digital platform of a professional Turkish language and university-prep center in Tashkent. Alongside course, teacher and results presentation, a CRM and Telegram bot integration handle internal management. The application flow is automated, significantly reducing administrative load.'
    },
    tech: ['React', 'CRM', 'Telegram Bot', 'Node.js'],
    images: ['/projects/adizone1.webp', '/projects/adizone2.webp', '/projects/adizone3.webp', '/projects/adizone4.webp'],
    url: 'https://adizone.uz',
    year: 2026,
    color: { bg: '#b91c2c', fg: '#ffffff' },
    featured: true
  },
  {
    slug: 'kochirish',
    name: 'Kochirish Xizmati',
    category: {
      UZ: 'Logistika uchun landing',
      RU: 'Лендинг для логистики',
      EN: 'Logistics landing page'
    },
    desc: {
      UZ: 'Ko‘chirish va sklad xizmati sahifasi: kalkulyator narxni hisoblaydi, buyurtma Telegram’ga tushadi.',
      RU: 'Страница сервиса переездов и хранения: калькулятор считает цену, заказ приходит в Telegram.',
      EN: 'A page for a moving and storage service: a calculator works out the price and the order arrives in Telegram.'
    },
    longDesc: {
      UZ: 'Kochirish.uz — professional ko‘chirish xizmati va sklad saqlash kompaniyasining yuqori konversiyali landing sahifasi. Ko‘p parametrli tarif kalkulyatori mijozga narxni bir zumda hisoblab beradi, buyurtmalar Telegram orqali real vaqtda operatorga tushadi. Mobile-first dizayn va lokal SEO tufayli sayt qidiruvda yetakchi pozitsiyalarni egalladi.',
      RU: 'Kochirish.uz — высококонверсионный лендинг профессиональной компании по переездам и складскому хранению. Многопараметрический калькулятор мгновенно рассчитывает цену, заказы в реальном времени поступают оператору в Telegram. Благодаря mobile-first дизайну и локальному SEO сайт занял лидирующие позиции в поиске.',
      EN: 'Kochirish.uz is a high-converting landing page for a professional moving and storage company. A multi-variable tariff calculator instantly quotes prices, and orders reach the operator in Telegram in real time. Mobile-first design and local SEO took the site to top search positions.'
    },
    tech: ['Landing Page', 'SEO', 'Mobile First', 'Telegram API'],
    images: ['/projects/move1.webp', '/projects/move2.webp', '/projects/move3.webp', '/projects/move4.png'],
    // Sayt hozir ochilmaydi, havola vaqtincha olingan
    year: 2025,
    color: { bg: '#1546d8', fg: '#ffffff' },
    featured: true
  },
  {
    slug: 'zarnigor',
    name: 'Zarnigor Wedding',
    category: {
      UZ: 'CRM va bron tizimi',
      RU: 'CRM и система бронирования',
      EN: 'CRM and booking system'
    },
    desc: {
      UZ: 'To‘y liboslari ijarasi uchun tizim: katalog, bron kalendari va moliyaviy hisob.',
      RU: 'Система для проката свадебных нарядов: каталог, календарь бронирования и финансовый учёт.',
      EN: 'A system for a wedding dress rental business: catalog, booking calendar and finances.'
    },
    longDesc: {
      UZ: 'Zarnigor Wedding — premium to‘y liboslari ijarasi biznesining raqamli platformasi. Katalog, bron kalendari va moliyaviy hisob-kitob yagona tizimda birlashtirilgan. Har bir libos bandligi real vaqtda kuzatiladi, mijoz oqimi CRM orqali boshqariladi va biznes egasi mobil qurilmadan to‘liq nazoratga ega.',
      RU: 'Zarnigor Wedding — цифровая платформа бизнеса аренды премиальных свадебных нарядов. Каталог, календарь бронирования и финансовый учёт объединены в единой системе. Занятость каждого наряда отслеживается в реальном времени, поток клиентов управляется через CRM, а владелец имеет полный контроль с мобильного устройства.',
      EN: 'Zarnigor Wedding is the digital platform of a premium wedding dress rental business. Catalog, booking calendar and financial ledgering live in a single system. Each item\'s availability is tracked in real time, the client flow is managed through the CRM, and the owner has full control from a mobile device.'
    },
    tech: ['Vue.js', 'Laravel', 'MySQL', 'CRM'],
    images: ['/projects/zarnigor1.png', '/projects/zarnigor2.png', '/projects/zarnigor3.webp', '/projects/zarnigor4.webp'],
    url: 'https://wedding-homes-crm.vercel.app/',
    year: 2025,
    color: { bg: '#e9cf9d', fg: '#2b1c06' },
    featured: true
  },
  {
    slug: 'gogermany',
    name: 'GoGermany Consulting',
    category: {
      UZ: 'Konsalting agentligi sayti',
      RU: 'Сайт консалтингового агентства',
      EN: 'Consulting agency website'
    },
    desc: {
      UZ: 'Germaniyada ta’lim va ish bo‘yicha agentlik sayti: xizmatlar, ariza formalari va muvaffaqiyat tarixlari.',
      RU: 'Сайт агентства по учёбе и работе в Германии: услуги, формы заявок и истории успеха.',
      EN: 'A website for an agency that helps people study and work in Germany: services, application forms and success stories.'
    },
    longDesc: {
      UZ: 'GoGermany — Germaniyada ta’lim va ish bo‘yicha konsalting agentligining raqamli platformasi. Xizmatlar taqdimoti, ariza formalari va muvaffaqiyat tarixlarini o‘z ichiga olgan sayt Yevropa vizual standartlariga mos ravishda loyihalashtirilgan. Konversiyaga yo‘naltirilgan UX mijozlarni konsultatsiyaga yozilishga samarali yetaklaydi.',
      RU: 'GoGermany — цифровая платформа консалтингового агентства по образованию и работе в Германии. Сайт с презентацией услуг, формами заявок и историями успеха спроектирован в соответствии с европейскими визуальными стандартами. Ориентированный на конверсию UX эффективно ведёт клиентов к записи на консультацию.',
      EN: 'GoGermany is the digital platform of a consulting agency for education and employment in Germany. Featuring service presentations, application forms and success stories, the site follows European visual standards. Conversion-focused UX effectively leads clients to book a consultation.'
    },
    tech: ['React', 'Tailwind CSS', 'UX/UI'],
    images: ['/projects/ger(1).webp', '/projects/ger(2).webp', '/projects/ger(3).png', '/projects/ger(4).png'],
    url: 'https://gogermany-nu.vercel.app/',
    year: 2025,
    color: { bg: '#f49a1a', fg: '#1c1002' },

  },
  {
    slug: 'jetour',
    name: 'Jetour Uzbekistan',
    category: {
      UZ: 'Avtosalon promo-sayti',
      RU: 'Промо-сайт автобренда',
      EN: 'Car brand promo site'
    },
    desc: {
      UZ: 'Avtobrend sayti: 3D ko‘rinish, modellar katalogi va test-drayvga yozilish formasi.',
      RU: 'Сайт автобренда с 3D-визуализацией, каталогом моделей и записью на тест-драйв.',
      EN: 'A car brand site with 3D visuals, a model catalog and test-drive sign-up.'
    },
    longDesc: {
      UZ: 'Jetour Uzbekistan — premium avtobrend uchun yaratilgan promo-platforma. Three.js asosidagi 3D vizualizatsiya va GSAP animatsiyalari avtomobil dinamikasini ekranda his qilish imkonini beradi. Modellar katalogi, texnik xususiyatlar va test-drayvga yozilish formasi bilan to‘liq marketing vositasi sifatida ishlaydi.',
      RU: 'Jetour Uzbekistan — промо-платформа для премиального автобренда. 3D-визуализация на Three.js и анимации GSAP позволяют почувствовать динамику автомобиля на экране. С каталогом моделей, техническими характеристиками и формой записи на тест-драйв работает как полноценный маркетинговый инструмент.',
      EN: 'Jetour Uzbekistan is a promo platform for a premium car brand. Three.js 3D visualization and GSAP animations convey vehicle dynamics on screen. With a model catalog, tech specs and a test-drive form, it works as a complete marketing tool.'
    },
    tech: ['Next.js', 'Three.js', 'GSAP'],
    images: ['/projects/jetour1.webp', '/projects/jetour2.webp', '/projects/jetour3.webp', '/projects/jetour4.webp'],
    url: 'https://jetour-app.vercel.app/',
    year: 2023,
    color: { bg: '#2a2e33', fg: '#ffffff' }
  },
  {
    slug: 'dono',
    name: 'Dono-Dance',
    category: {
      UZ: 'Raqs maktabi platformasi',
      RU: 'Платформа школы танцев',
      EN: 'Dance school platform'
    },
    desc: {
      UZ: 'O‘quvchi jadval va natijalarini, ota-ona to‘lov va davomatni shaxsiy kabinetda ko‘radi.',
      RU: 'Ученики видят расписание и результаты, родители следят за оплатой и посещаемостью в личном кабинете.',
      EN: 'Students see schedules and results; parents follow payments and attendance in their own account.'
    },
    longDesc: {
      UZ: 'Dono-Dance — raqs maktabi uchun raqamli o‘quv platformasi. O‘quvchilar jadval va natijalarni, ota-onalar to‘lovlar va davomatni shaxsiy kabinetlar orqali kuzatib boradi. Administratsiya uchun guruhlar, o‘qituvchilar va moliya boshqaruvi yagona panelda jamlangan.',
      RU: 'Dono-Dance — цифровая учебная платформа для школы танцев. Ученики следят за расписанием и результатами, родители — за оплатами и посещаемостью через личные кабинеты. Для администрации управление группами, преподавателями и финансами собрано в единой панели.',
      EN: 'Dono-Dance is a digital learning platform for a dance school. Students track schedules and results, parents track payments and attendance through personal portals. For administration, group, teacher and finance management is unified in a single panel.'
    },
    tech: ['WordPress', 'PHP', 'Custom Theme'],
    images: ['/projects/dance1.webp', '/projects/dance2.webp', '/projects/dance3.webp', '/projects/dance4.webp'],
    url: 'https://webleaders-project-dance.vercel.app/',
    year: 2023,
    color: { bg: '#a81f86', fg: '#ffffff' }
  },
  {
    slug: 'telmee',
    name: 'Telmee Market',
    category: {
      UZ: 'Marketpleys',
      RU: 'Маркетплейс',
      EN: 'E-commerce marketplace'
    },
    desc: {
      UZ: 'Do‘konlar va oddiy sotuvchilar uchun marketpleys: chat, buyurtma kuzatuvi va sotuvchi kabineti.',
      RU: 'Маркетплейс для магазинов и частных продавцов: чат, отслеживание заказов и кабинет продавца.',
      EN: 'A marketplace for shops and private sellers, with chat, order tracking and seller accounts.'
    },
    longDesc: {
      UZ: 'Telmee Market — B2C va P2P savdo modellarini birlashtiruvchi yuqori tezlikdagi marketpleys. MERN stack va Socket.io asosida qurilgan tizim real vaqtdagi chat, buyurtma kuzatuvi va sotuvchi kabinetlarini taqdim etadi. Mahsulot katalogi yuqori yuklamalarga mo‘ljallangan arxitekturada ishlaydi.',
      RU: 'Telmee Market — высокоскоростной маркетплейс, объединяющий модели торговли B2C и P2P. Построенная на MERN-стеке и Socket.io система предоставляет чат в реальном времени, отслеживание заказов и кабинеты продавцов. Каталог товаров работает на архитектуре, рассчитанной на высокие нагрузки.',
      EN: 'Telmee Market is a high-speed marketplace combining B2C and P2P commerce models. Built on the MERN stack and Socket.io, it provides real-time chat, order tracking and seller dashboards. The product catalog runs on a high-load architecture.'
    },
    tech: ['MERN Stack', 'Socket.io', 'Real-time'],
    images: ['/projects/telmee1.webp', '/projects/telmee2.webp', '/projects/telmee3.webp', '/projects/telmee4.webp'],
    year: 2022,
    color: { bg: '#fbcb3f', fg: '#1f1700' }
  }
]