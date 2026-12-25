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
}


export const staticProjects: Project[] = [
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
    featured: true
  },
  {
    slug: 'biohill',
    name: 'BioHill',
    category: {
      UZ: 'Mahsulot Sayti',
      RU: 'Сайт продукта',
      EN: 'Product Website'
    },
    desc: {
      UZ: 'Bo‘g‘im va suyaklar uchun tabiiy qo‘shimcha brendining uch tilli sayti: tarkib, video hikoyalar va ariza formasi.',
      RU: 'Сайт бренда натуральной добавки для суставов и костей на трёх языках: состав, видеоистории и форма заявки.',
      EN: 'A three-language website for a natural joint and bone supplement brand, with ingredients, video stories and a request form.'
    },
    longDesc: {
      UZ: 'BioHill bo‘g‘im va suyaklar uchun o‘simlik ekstraktlari asosidagi biologik faol qo‘shimcha ishlab chiqaradi. Saytda mahsulot tarkibi, kimlar uchun mo‘ljallangani, mijozlarning video hikoyalari va aloqa alohida sahifalarga ajratilgan. Ko‘rgan odam shu yerning o‘zida qo‘ng‘iroq qiladi, Telegram’ga yozadi yoki ariza qoldiradi. Sayt o‘zbek, rus va ingliz tillarida ishlaydi, har bir til Google uchun alohida manzilda. Dizayn qora va oltin rangda, tungi rejim ham bor.',
      RU: 'BioHill выпускает биологически активную добавку для суставов и костей на основе растительных экстрактов. Состав, информация о том, кому подходит продукт, видеоистории клиентов и контакты разнесены по отдельным страницам. Посетитель может сразу позвонить, написать в Telegram или оставить заявку. Сайт работает на узбекском, русском и английском, у каждого языка свой адрес для Google. Дизайн в чёрном и золотом, есть ночной режим.',
      EN: 'BioHill makes a plant-extract supplement for joints and bones. Ingredients, who it is for, customer video stories and contacts each have their own page. Visitors can call, write on Telegram or leave a request right there. The site runs in Uzbek, Russian and English, with a separate address for each language so Google can index them. The design is black and gold, with a night mode.'
    },
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    images: ['/projects/biohill.webp', '/projects/biohill2.webp', '/projects/biohill3.webp', '/projects/biohill4.webp', '/projects/biohill5.webp'],
    url: 'https://www.biohill.uz',
    year: 2026,
    featured: true
  },
  {
    slug: 'moslik',
    name: 'Moslik',
    category: {
      UZ: 'Buxgalteriya Tizimi',
      RU: 'Система для бухгалтеров',
      EN: 'Accounting System'
    },
    desc: {
      UZ: 'Bank ko‘chirmasi va faktura ro‘yxatini solishtirib, farqi bor kontragentlarni ajratib beradigan onlayn tizim.',
      RU: 'Онлайн-система, которая сверяет банковскую выписку со списком счетов-фактур и показывает контрагентов с расхождениями.',
      EN: 'An online system that matches a bank statement against an invoice list and flags every counterparty that does not add up.'
    },
    longDesc: {
      UZ: 'Moslik O‘zbekistondagi buxgalterlar uchun qilingan. Buxgalter bank ko‘chirmasi va fakturalar ro‘yxatini Excel yoki CSV holida yuklaydi. Tizim ularni har bir kontragent bo‘yicha solishtiradi va qayerda faktura yoki pul yetishmayotganini ko‘rsatadi. Akt sverki, qarzdorlik yoshi va Excel hisobot ham shu yerda tayyor bo‘ladi. Interfeys o‘zbek (lotin va kirill), rus va ingliz tillarida.',
      RU: 'Moslik сделан для бухгалтеров Узбекистана. Бухгалтер загружает банковскую выписку и список счетов-фактур в Excel или CSV. Система сверяет их по каждому контрагенту и показывает, где не хватает фактуры или оплаты. Акт сверки, возраст задолженности и отчёт в Excel готовятся здесь же. Интерфейс на узбекском (латиница и кириллица), русском и английском.',
      EN: 'Moslik is built for accountants in Uzbekistan. They upload a bank statement and an invoice list as Excel or CSV. The system compares the two for every counterparty and shows where an invoice or a payment is missing. Reconciliation acts, debt ageing and Excel reports come from the same place. The interface runs in Uzbek (Latin and Cyrillic), Russian and English.'
    },
    tech: ['Next.js', 'TypeScript', 'Firebase', 'ExcelJS'],
    images: ['/projects/moslik1.webp', '/projects/moslik2.webp', '/projects/moslik3.webp', '/projects/moslik4.webp'],
    url: 'https://www.moslik.uz',
    year: 2026,
    featured: false
  },
  {
    slug: 'hilaledu',
    name: 'Hilal Edu',
    category: {
      UZ: 'Ta’lim LMS Platformasi',
      RU: 'Образовательная LMS-платформа',
      EN: 'Educational LMS Platform'
    },
    desc: {
      UZ: 'Yuqori yuklamalarga chidamli, ta’lim jarayonlarini raqamlashtiruvchi kompleks ta’lim platformasi.',
      RU: 'Устойчивая к высоким нагрузкам комплексная образовательная платформа, цифровизирующая учебный процесс.',
      EN: 'Highly scalable educational LMS engineered to digitalize academic operations at scale.'
    },
    longDesc: {
      UZ: 'Hilal Edu — Toshkentdagi professional turk tili markazi uchun yaratilgan zamonaviy ta’lim platformasi. Kurslar katalogi, onlayn ro‘yxatdan o‘tish, daraja testlari va SEO-optimallashtirilgan kontent arxitekturasi orqali markaz organik trafikni bir necha barobar oshirdi. Sayt Next.js asosida qurilgan bo‘lib, Google PageSpeed’da yuqori ball bilan ishlaydi.',
      RU: 'Hilal Edu — современная образовательная платформа для профессионального центра турецкого языка в Ташкенте. Каталог курсов, онлайн-запись, тесты уровня и SEO-оптимизированная контентная архитектура позволили центру кратно увеличить органический трафик. Сайт построен на Next.js и показывает высокие баллы в Google PageSpeed.',
      EN: 'Hilal Edu is a modern educational platform for a professional Turkish language center in Tashkent. A course catalog, online enrollment, level tests and SEO-optimized content architecture multiplied the center\'s organic traffic. Built with Next.js, it scores high on Google PageSpeed.'
    },
    tech: ['Next.js', 'SEO', 'Shadcn UI', 'Tailwind CSS'],
    images: ['/projects/hilaledu1.webp', '/projects/hilaledu2.webp', '/projects/hilaledu3.webp', '/projects/hilaledu4.webp'],
    url: 'https://hilaledu.uz',
    year: 2026,
    featured: true
  },
  {
    slug: 'toybron',
    name: 'ToyBron AI Ecosystem',
    category: {
      UZ: 'AI Marketplace & Super-CRM',
      RU: 'AI Marketplace & Super-CRM',
      EN: 'AI Marketplace & Super-CRM'
    },
    desc: {
      UZ: 'Sun’iy intellektga asoslangan ekotizim. Operatsion, moliyaviy va logistika jarayonlarini to‘liq avtomatlashtirish.',
      RU: 'Экосистема на базе искусственного интеллекта. Полная автоматизация операционных, финансовых и логистических процессов.',
      EN: 'Ecosystem based on artificial intelligence. Full automation of operational, financial, and logistical processes.'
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
    featured: true
  },
  {
    slug: 'lutsente',
    name: 'Lutsente',
    category: {
      UZ: 'Premium Korporativ Sayt',
      RU: 'Премиальный корпоративный сайт',
      EN: 'Premium Corporate Website'
    },
    desc: {
      UZ: 'Xalqaro xoldingning raqamli nufuzi. Uch tilda to‘liq sinxronlashgan korporativ resurs.',
      RU: 'Цифровой авторитет международного холдинга. Полностью синхронизированный корпоративный ресурс на трех языках.',
      EN: 'Digital footprint of a multinational holding. Corporate resource synchronized across 3 languages.'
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
    featured: true
  },
  {
    slug: 'adizone',
    name: 'Adizone Education',
    category: {
      UZ: 'Ta’lim Platformasi',
      RU: 'Образовательная платформа',
      EN: 'Educational Platform'
    },
    desc: {
      UZ: 'Ta’lim muassasalari zanjiri uchun ERP yechim. Talabalar va to‘lovlar hisobini to‘liq avtomatlashtirish.',
      RU: 'ERP-решение для сетей учебных заведений. Полная автоматизация учета студентов и платежей.',
      EN: 'ERP infrastructure for academy chains. Full automation of student management, billing, and certification.'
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
    featured: true
  },
  {
    slug: 'cambridge-school',
    name: 'Cambridge School',
    category: {
      UZ: 'Vebinar Landing Page',
      RU: 'Лендинг вебинара',
      EN: 'Webinar Landing Page'
    },
    desc: {
      UZ: 'Xususiy maktabning grant vebinari uchun landing: teskari sanoq, dastur va Telegram orqali ro‘yxatdan o‘tish.',
      RU: 'Лендинг вебинара о грантах частной школы: обратный отсчёт, программа и запись через Telegram.',
      EN: 'A landing page for a private school’s grant webinar, with a countdown, the programme and sign-up through Telegram.'
    },
    longDesc: {
      UZ: 'Toshkentdagi Cambridge xalqaro maktabi 2026-yil avgustda ota-onalar uchun grant haqida bepul vebinar o‘tkazdi. Landing shu vebinarga odam yig‘ish uchun qilingan: grant shartlari, vebinar dasturi, efirgacha teskari sanoq va bitta asosiy tugma. Instagram reklamasidan kirgan odamda Telegram ko‘pincha ilovada ochilmaydi, shuning uchun sahifa buni aniqlab, ilovaning o‘zini ochadi. Reklama natijasi Meta Pixel orqali kuzatiladi.',
      RU: 'Международная школа Cambridge в Ташкенте провела в августе 2026 года бесплатный вебинар о грантах для родителей. Лендинг собирал на него участников: условия гранта, программа, обратный отсчёт до эфира и одна главная кнопка. У тех, кто приходит из рекламы в Instagram, Telegram часто не открывается в приложении, поэтому страница распознаёт это и запускает само приложение. Результат рекламы отслеживается через Meta Pixel.',
      EN: 'Cambridge international school in Tashkent ran a free webinar on grants for parents in August 2026. This page gathered the audience: grant terms, programme, a countdown to the broadcast and one main button. For visitors coming from Instagram ads, Telegram often fails to open in the app, so the page detects this and launches the app itself. Ad results are tracked with Meta Pixel.'
    },
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Meta Pixel'],
    images: ['/projects/cambridge1.webp', '/projects/cambridge2.webp', '/projects/cambridge3.webp', '/projects/cambridge4.webp'],
    url: 'https://cambridge-school-vebinar.vercel.app',
    year: 2026,
    featured: false
  },
  {
    slug: 'bekzod-chorshanbiyev',
    name: 'Bekzod Chorshanbiyev',
    category: {
      UZ: 'Darslik Landing Page',
      RU: 'Лендинг бесплатного урока',
      EN: 'Free Lesson Landing Page'
    },
    desc: {
      UZ: 'Yuridik universitetga tayyorlaydigan ustozning bepul darsligi uchun landing: ariza qoldirilgach darslik Telegram botda ochiladi.',
      RU: 'Лендинг бесплатного урока преподавателя права: после заявки урок открывается в Telegram-боте.',
      EN: 'A landing page for a law tutor’s free lesson. After the form is sent, the lesson opens in a Telegram bot.'
    },
    longDesc: {
      UZ: 'Bekzod Chorshanbiyev abituriyentlarni yuridik universitetga tayyorlaydi. Sahifada darslikda nimalar borligi va ustoz haqida qisqa ma’lumot berilgan. Odam ismi va raqamini qoldiradi, ariza Telegram’ga tushadi, o‘zi esa darslik beriladigan botga o‘tadi. Sahifa telefon uchun qilingan: tugma doim ekranda turadi. Reklama natijasi Meta Pixel orqali kuzatiladi.',
      RU: 'Бекзод Чоршанбиев готовит абитуриентов к поступлению в юридический университет. На странице коротко рассказано, что есть в уроке и кто его ведёт. Посетитель оставляет имя и номер, заявка приходит в Telegram, а сам он переходит в бот с уроком. Страница сделана под телефон: кнопка всегда на экране. Результат рекламы отслеживается через Meta Pixel.',
      EN: 'Bekzod Chorshanbiyev prepares applicants for law school. The page briefly covers what the lesson includes and who teaches it. Visitors leave a name and number, the request arrives in Telegram, and they continue to the bot with the lesson. It is built for phones, with the button always on screen. Ad results are tracked with Meta Pixel.'
    },
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Telegram Bot'],
    images: ['/projects/bekzod1.webp', '/projects/bekzod2.webp'],
    url: 'https://bekzod-chorshanbiyev.vercel.app',
    year: 2026,
    featured: false
  },
  {
    slug: 'kochirish',
    name: 'Kochirish Xizmati',
    category: {
      UZ: 'Logistika Landing Page',
      RU: 'Логистический Landing Page',
      EN: 'Logistics Landing Page'
    },
    desc: {
      UZ: 'Logistika sohasida samarali yechim. Murakkab tarif kalkulyatori va real vaqtdagi buyurtmalar.',
      RU: 'Эффективное решение в сфере логистики. Сложный тарифный калькулятор и заказы в реальном времени.',
      EN: 'A leading logistics web core featuring a multi-variable tariff calculator and real-time ordering.'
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
    featured: false
  },
  {
    slug: 'zarnigor',
    name: 'Zarnigor Wedding',
    category: {
      UZ: 'CRM & Bron Tizimi',
      RU: 'CRM и система бронирования',
      EN: 'Bespoke CRM & Booking'
    },
    desc: {
      UZ: 'Premium ijara industriyasi uchun ERP yechim. Bron tizimi va moliyaviy hisob-kitobni avtomatlashtirish.',
      RU: 'ERP-решение для индустрии премиальной аренды. Автоматизация системы бронирования и финансового учета.',
      EN: 'Bespoke ERP architecture for the luxury rental industry, featuring booking systems and automated ledgering.'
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
    featured: true
  },
  {
    slug: 'gogermany',
    name: 'GoGermany Consulting',
    category: {
      UZ: 'Konsalting Agentligi Sayti',
      RU: 'Портал международного консалтинга',
      EN: 'International Consulting Portal'
    },
    desc: {
      UZ: 'Konsalting xizmatlari uchun optimallashgan, Yevropa standartlari asosidagi raqamli platforma.',
      RU: 'Оптимизированная цифровая платформа для консалтинговых услуг на базе европейских стандартов.',
      EN: 'A high-conversion international consulting engine architected according to European visual standards.'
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

  },
  {
    slug: 'jetour',
    name: 'Jetour Uzbekistan',
    category: {
      UZ: 'Avtosalon Promo Sayt',
      RU: 'Промо-сайт автобренда',
      EN: 'Automotive Digital Experience'
    },
    desc: {
      UZ: 'Premium avtobrend uchun promo-platforma. Dinamika va nufuzni vizual yetkazish.',
      RU: 'Промо-платформа для автобренда премиум-класса. Визуальная передача динамики и статуса.',
      EN: 'Premium car brand promo platform delivering mechanical power and aesthetics visually.'
    },
    longDesc: {
      UZ: 'Jetour Uzbekistan — premium avtobrend uchun yaratilgan promo-platforma. Three.js asosidagi 3D vizualizatsiya va GSAP animatsiyalari avtomobil dinamikasini ekranda his qilish imkonini beradi. Modellar katalogi, texnik xususiyatlar va test-drayvga yozilish formasi bilan to‘liq marketing vositasi sifatida ishlaydi.',
      RU: 'Jetour Uzbekistan — промо-платформа для премиального автобренда. 3D-визуализация на Three.js и анимации GSAP позволяют почувствовать динамику автомобиля на экране. С каталогом моделей, техническими характеристиками и формой записи на тест-драйв работает как полноценный маркетинговый инструмент.',
      EN: 'Jetour Uzbekistan is a promo platform for a premium car brand. Three.js 3D visualization and GSAP animations convey vehicle dynamics on screen. With a model catalog, tech specs and a test-drive form, it works as a complete marketing tool.'
    },
    tech: ['Next.js', 'Three.js', 'GSAP'],
    images: ['/projects/jetour1.webp', '/projects/jetour2.webp', '/projects/jetour3.webp', '/projects/jetour4.webp'],
    url: 'https://jetour-app.vercel.app/',
    year: 2023
  },
  {
    slug: 'dono',
    name: 'Dono-Dance',
    category: {
      UZ: 'Raqs Maktabi Platformasi',
      RU: 'Платформа школы танцев',
      EN: 'Dance School Platform'
    },
    desc: {
      UZ: 'Raqamli o‘quv platformasi. Ota-onalar va o‘quvchilar uchun shaxsiy kabinetlar ekotizimi.',
      RU: 'Цифровая учебная платформа. Экосистема личных кабинетов для родителей и учащихся.',
      EN: 'Educational infrastructure with dedicated portals for students, parents, and billing managers.'
    },
    longDesc: {
      UZ: 'Dono-Dance — raqs maktabi uchun raqamli o‘quv platformasi. O‘quvchilar jadval va natijalarni, ota-onalar to‘lovlar va davomatni shaxsiy kabinetlar orqali kuzatib boradi. Administratsiya uchun guruhlar, o‘qituvchilar va moliya boshqaruvi yagona panelda jamlangan.',
      RU: 'Dono-Dance — цифровая учебная платформа для школы танцев. Ученики следят за расписанием и результатами, родители — за оплатами и посещаемостью через личные кабинеты. Для администрации управление группами, преподавателями и финансами собрано в единой панели.',
      EN: 'Dono-Dance is a digital learning platform for a dance school. Students track schedules and results, parents track payments and attendance through personal portals. For administration, group, teacher and finance management is unified in a single panel.'
    },
    tech: ['WordPress', 'PHP', 'Custom Theme'],
    images: ['/projects/dance1.webp', '/projects/dance2.webp', '/projects/dance3.webp', '/projects/dance4.webp'],
    url: 'https://webleaders-project-dance.vercel.app/',
    year: 2023
  },
  {
    slug: 'telmee',
    name: 'Telmee Market',
    category: {
      UZ: 'E-Commerce Platforma',
      RU: 'Маркетплейс нового поколения',
      EN: 'Next-Gen E-Commerce Market'
    },
    desc: {
      UZ: 'Yuqori tezlikdagi marketpleys. B2C va P2P savdo modellarini qo‘llab-quvvatlovchi elektron tijorat yechimi.',
      RU: 'Высокоскоростной маркетплейс. Электронное торговое решение, поддерживающее модели B2C и P2P.',
      EN: 'Highly optimized digital marketplace managing hybrid B2C and P2P transaction commerce rails.'
    },
    longDesc: {
      UZ: 'Telmee Market — B2C va P2P savdo modellarini birlashtiruvchi yuqori tezlikdagi marketpleys. MERN stack va Socket.io asosida qurilgan tizim real vaqtdagi chat, buyurtma kuzatuvi va sotuvchi kabinetlarini taqdim etadi. Mahsulot katalogi yuqori yuklamalarga mo‘ljallangan arxitekturada ishlaydi.',
      RU: 'Telmee Market — высокоскоростной маркетплейс, объединяющий модели торговли B2C и P2P. Построенная на MERN-стеке и Socket.io система предоставляет чат в реальном времени, отслеживание заказов и кабинеты продавцов. Каталог товаров работает на архитектуре, рассчитанной на высокие нагрузки.',
      EN: 'Telmee Market is a high-speed marketplace combining B2C and P2P commerce models. Built on the MERN stack and Socket.io, it provides real-time chat, order tracking and seller dashboards. The product catalog runs on a high-load architecture.'
    },
    tech: ['MERN Stack', 'Socket.io', 'Real-time'],
    images: ['/projects/telmee1.webp', '/projects/telmee2.webp', '/projects/telmee3.webp', '/projects/telmee4.webp'],
    // Sayt hozir ochilmaydi, havola vaqtincha olingan
    year: 2022
  }
]