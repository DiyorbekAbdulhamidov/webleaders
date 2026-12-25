import type { Lang } from '@/i18n'

export interface ServiceText {
  name: string
  /** Xizmatlar ro'yxatidagi bir qatorlik izoh */
  short: string
  price: string
  term: string
  title: string
  lead: string
  forWho: string
  includes: string[]
  faq: { q: string; a: string }[]
  meta: { title: string; description: string }
}

export interface Service {
  slug: string
  /** Eng past narx, so'mda. Narxi topshiriqqa bog'liq bo'lsa yozilmaydi. */
  priceFrom?: number
  /** Portfoliodagi mos loyihalar (slug) */
  cases: string[]
  text: Record<Lang, ServiceText>
}

export const services: Service[] = [
  {
    slug: 'sayt-yaratish',
    priceFrom: 1500000,
    cases: ['hilaledu', 'lutsente', 'jetour'],
    text: {
      uz: {
        name: 'Sayt yaratish',
        short: 'Landing va korporativ saytlar. Mijoz telefonidan kirib, bir daqiqada ariza qoldiradi.',
        price: '1,5 mln so‘mdan',
        term: '3 ish kunidan',
        title: 'Sayt yaratish',
        lead: 'Bitta sahifali landing yoki ko‘p sahifali korporativ sayt. Dizayn tayyor shablondan olinmaydi, brendingiz va mijozlaringizga qarab chiziladi.',
        forWho: 'Mijozlari Instagram yoki tavsiya orqali keladigan, lekin Google’da topilmaydigan biznes uchun. Reklama yoqmoqchi bo‘lsangiz ham kerak: odam qayerga kirishi va nima bosishi aniq bo‘ladi.',
        includes: [
          'Sahifa tuzilmasi va matnlar rejasi',
          'Telefon, planshet va kompyuter uchun dizayn',
          'Ariza formasi: xabar Telegram yoki emailga tushadi',
          'Google uchun meta-teglar, sitemap va tezlik sozlamalari',
          'Korporativ saytda boshqaruv paneli: matn va rasmni o‘zingiz almashtirasiz',
          'Domen va hostingni ulash'
        ],
        faq: [
          { q: 'Landing va korporativ saytning farqi nima?', a: 'Landing bitta sahifa: bitta xizmat yoki aksiya uchun, 1,5 mln so‘mdan. Korporativ sayt 5 va undan ortiq sahifa: xizmatlar, ishlar, yangiliklar, 4,5 mln so‘mdan.' },
          { q: 'Matn va rasmlarni kim tayyorlaydi?', a: 'Sizda bor material bilan boshlaymiz. Matn tuzilmasini biz taklif qilamiz, siz ma’lumotni tasdiqlaysiz.' },
          { q: 'Eski saytimni yangilab berasizmi?', a: 'Ha. Avval eski saytni ko‘rib chiqamiz, keyin uni tuzatish arzonmi yoki yangisini qilishmi, ochiq aytamiz.' }
        ],
        meta: {
          title: 'Landing va korporativ sayt yaratish, 1,5 mln so‘mdan | Webleaders',
          description: 'Toshkentda sayt yaratish xizmati. Landing 3–5 ish kunida, korporativ sayt 2–3 haftada. Telefonga mos dizayn, Telegram’ga ariza, SEO asoslari.'
        }
      },
      ru: {
        name: 'Создание сайтов',
        short: 'Лендинги и корпоративные сайты. Клиент заходит с телефона и за минуту оставляет заявку.',
        price: 'от 1,5 млн сум',
        term: 'от 3 рабочих дней',
        title: 'Создание сайтов',
        lead: 'Одностраничный лендинг или корпоративный сайт на много страниц. Дизайн рисуем под ваш бренд и ваших клиентов, без готовых шаблонов.',
        forWho: 'Бизнесу, к которому приходят из Instagram и по рекомендациям, но которого нет в Google. Нужен и перед запуском рекламы: понятно, куда попадёт человек и что нажмёт.',
        includes: [
          'Структура страниц и план текстов',
          'Дизайн для телефона, планшета и компьютера',
          'Форма заявки: сообщение приходит в Telegram или на почту',
          'Мета-теги, sitemap и настройка скорости для Google',
          'Панель управления на корпоративном сайте: тексты и фото меняете сами',
          'Подключение домена и хостинга'
        ],
        faq: [
          { q: 'Чем лендинг отличается от корпоративного сайта?', a: 'Лендинг это одна страница под одну услугу или акцию, от 1,5 млн сум. Корпоративный сайт это 5 и больше страниц: услуги, работы, новости, от 4,5 млн сум.' },
          { q: 'Кто готовит тексты и фото?', a: 'Начинаем с материалов, которые у вас есть. Структуру текстов предлагаем мы, вы подтверждаете факты.' },
          { q: 'Можете обновить старый сайт?', a: 'Да. Сначала посмотрим его и честно скажем, что дешевле: исправить или сделать новый.' }
        ],
        meta: {
          title: 'Лендинг и корпоративный сайт под ключ в Ташкенте | Webleaders',
          description: 'Разработка сайтов в Ташкенте от 1,5 млн сум. Лендинг за 3–5 рабочих дней, корпоративный сайт за 2–3 недели. Заявки в Telegram, основы SEO.'
        }
      },
      en: {
        name: 'Websites',
        short: 'Landing pages and company websites. A visitor opens it on a phone and sends a request within a minute.',
        price: 'from 1.5M UZS',
        term: 'from 3 working days',
        title: 'Website development',
        lead: 'A one-page landing or a company website with many pages. We design around your brand and customers, never from a ready-made template.',
        forWho: 'Businesses that get customers from Instagram and referrals but cannot be found on Google. You also need one before running ads, so people land somewhere clear.',
        includes: [
          'Page structure and copy plan',
          'Design for phone, tablet and desktop',
          'Request form that sends messages to Telegram or email',
          'Meta tags, sitemap and speed tuning for Google',
          'Admin panel on company websites, so you can edit text and photos',
          'Domain and hosting setup'
        ],
        faq: [
          { q: 'What is the difference between a landing page and a company website?', a: 'A landing page is a single page for one service or offer, from 1.5M UZS. A company website has 5 or more pages with services, work and news, from 4.5M UZS.' },
          { q: 'Who prepares the text and photos?', a: 'We start with what you already have. We propose the copy structure and you confirm the facts.' },
          { q: 'Can you update my old website?', a: 'Yes. We look at it first and tell you openly whether fixing it or rebuilding it costs less.' }
        ],
        meta: {
          title: 'Website development in Tashkent, from 1.5M UZS | Webleaders',
          description: 'Landing pages in 3–5 working days and company websites in 2–3 weeks. Phone-first design, requests sent to Telegram, SEO basics included.'
        }
      }
    }
  },
  {
    slug: 'internet-dokon',
    priceFrom: 9000000,
    cases: ['oloymeva', 'telmee'],
    text: {
      uz: {
        name: 'Internet-do‘kon',
        short: 'Katalog, savat, Payme va Click to‘lovlari. Buyurtma darhol Telegram’ga keladi.',
        price: '9 mln so‘mdan',
        term: '1–2 oy',
        title: 'Internet-do‘kon yaratish',
        lead: 'Mijoz mahsulotni ko‘radi, savatga soladi va buyurtma beradi. Narx va mahsulotni telefoningizdan o‘zingiz o‘zgartirasiz.',
        forWho: 'Direct’da “narxi qancha?” degan savolga kun bo‘yi javob yozayotgan do‘konlar uchun. Narx, rasm va mavjudlik saytda turadi, siz tayyor buyurtma bilan ishlaysiz.',
        includes: [
          'Katalog, qidiruv va filtrlar',
          'Savat va qisqa buyurtma formasi',
          'Payme va Click orqali to‘lov yoki naqd to‘lov',
          'Boshqaruv paneli: narx, qoldiq, chegirma va buyurtma holati',
          'Yangi buyurtma haqida Telegram xabari',
          'Har bir mahsulotning Google’da topiladigan alohida sahifasi'
        ],
        faq: [
          { q: 'Onlayn to‘lov bo‘lishi shartmi?', a: 'Yo‘q. Faqat naqd yoki kartaga o‘tkazma bilan boshlash mumkin. Payme va Click keyin ham ulanadi.' },
          { q: 'Mahsulotlarni kim kiritadi?', a: 'Boshlang‘ich mahsulotlarni kelishuv bo‘yicha biz kiritamiz, keyin o‘zingiz panel orqali qo‘shasiz. Panelda ishlashni ko‘rsatib beramiz.' },
          { q: 'Instagram do‘konim bor, sayt nimaga kerak?', a: 'Google’da mahsulot qidirgan odam Instagram sahifangizni deyarli topmaydi. Saytda esa u narxni ko‘radi va kutmasdan buyurtma beradi.' }
        ],
        meta: {
          title: 'Internet-do‘kon yaratish Toshkentda, 9 mln so‘mdan | Webleaders',
          description: 'Internet-do‘kon va onlayn katalog yaratamiz: savat, Payme va Click, boshqaruv paneli, Telegram’ga buyurtma. Muddati 1–2 oy.'
        }
      },
      ru: {
        name: 'Интернет-магазин',
        short: 'Каталог, корзина, оплата через Payme и Click. Заказ сразу приходит в Telegram.',
        price: 'от 9 млн сум',
        term: '1–2 месяца',
        title: 'Создание интернет-магазина',
        lead: 'Клиент смотрит товар, кладёт в корзину и оформляет заказ. Цены и товары вы меняете сами с телефона.',
        forWho: 'Магазинам, которые весь день отвечают в директе на вопрос «сколько стоит?». Цена, фото и наличие есть на сайте, а вы работаете с готовыми заказами.',
        includes: [
          'Каталог, поиск и фильтры',
          'Корзина и короткая форма заказа',
          'Оплата через Payme и Click или наличными',
          'Панель управления: цены, остатки, скидки и статусы заказов',
          'Уведомления о новых заказах в Telegram',
          'Отдельная страница каждого товара, которую находит Google'
        ],
        faq: [
          { q: 'Онлайн-оплата обязательна?', a: 'Нет. Можно начать с наличных или перевода на карту, а Payme и Click подключить позже.' },
          { q: 'Кто заносит товары?', a: 'Первые товары по договорённости заносим мы, дальше вы добавляете их сами в панели. Покажем, как с ней работать.' },
          { q: 'У меня магазин в Instagram, зачем сайт?', a: 'Тот, кто ищет товар в Google, почти никогда не попадёт на ваш Instagram. На сайте он видит цену и заказывает, не дожидаясь ответа.' }
        ],
        meta: {
          title: 'Создание интернет-магазина в Ташкенте от 9 млн сум | Webleaders',
          description: 'Разработка интернет-магазинов и каталогов: корзина, Payme и Click, панель управления, заказы в Telegram. Срок 1–2 месяца.'
        }
      },
      en: {
        name: 'Online stores',
        short: 'Catalog, cart, Payme and Click payments. Orders reach you in Telegram right away.',
        price: 'from 9M UZS',
        term: '1–2 months',
        title: 'Online store development',
        lead: 'Customers browse, add to the cart and order. You change prices and products yourself from a phone.',
        forWho: 'Shops that spend the day answering “how much is it?” in direct messages. Prices, photos and stock live on the site, and you work with finished orders.',
        includes: [
          'Catalog, search and filters',
          'Cart and a short order form',
          'Payme and Click payments, or cash',
          'Admin panel for prices, stock, discounts and order status',
          'Telegram alerts for new orders',
          'A separate page for each product that Google can find'
        ],
        faq: [
          { q: 'Do I need online payments?', a: 'No. You can start with cash or card transfers and connect Payme and Click later.' },
          { q: 'Who adds the products?', a: 'We add the first products as agreed, then you add the rest in the panel. We show you how it works.' },
          { q: 'I already sell on Instagram. Why a website?', a: 'People searching for a product on Google rarely land on an Instagram page. On your site they see the price and order without waiting for a reply.' }
        ],
        meta: {
          title: 'Online store development in Uzbekistan, from 9M UZS | Webleaders',
          description: 'Online stores and catalogs with a cart, Payme and Click payments, an admin panel and Telegram order alerts. Ready in 1–2 months.'
        }
      }
    }
  },
  {
    slug: 'crm-erp',
    priceFrom: 9000000,
    cases: ['zarnigor', 'toybron', 'adizone'],
    text: {
      uz: {
        name: 'CRM va ERP',
        short: 'Mijozlar, to‘lovlar va xodimlar hisobi daftar va Excel o‘rniga bitta tizimda.',
        price: '9 mln so‘mdan',
        term: '1–2 oy',
        title: 'CRM va ERP tizim yaratish',
        lead: 'Tizimni sizning ish tartibingizga qarab quramiz. Ortiqcha bo‘lim bo‘lmaydi, xodim birinchi kundan tushunadi.',
        forWho: 'Buyurtma, bron yoki to‘lovni daftar, Excel va xotirada yuritayotgan biznes uchun. Kim qarzdor, qaysi kun band, kim qo‘ng‘iroq qilgan, hammasi bir joyda ko‘rinadi.',
        includes: [
          'Ish jarayoningiz tahlili va tizim sxemasi',
          'Mijozlar bazasi va arizalar holati',
          'To‘lov, qarzdorlik va daromad hisoboti',
          'Bron yoki ish kalendari',
          'Xodimlar uchun alohida ruxsatlar',
          'Telegram bot, sayt va to‘lov tizimlari bilan ulash'
        ],
        faq: [
          { q: 'Tayyor CRM olish arzon emasmi?', a: 'Jarayoningiz oddiy bo‘lsa, tayyor CRM yetadi va buni sizga aytamiz. O‘z tizimingiz ish tartibi o‘ziga xos bo‘lganda yoki bir nechta dasturni birlashtirish kerak bo‘lganda foyda beradi.' },
          { q: 'Excel’dagi ma’lumotlar o‘tadimi?', a: 'Ha, mijozlar va to‘lovlar ro‘yxatini tizimga ko‘chirib beramiz.' },
          { q: 'Xodimlar ishlata oladimi?', a: 'Topshirishda jamoangizga jonli ko‘rsatamiz. Savol chiqsa, texnik yordam davrida javob beramiz.' }
        ],
        meta: {
          title: 'CRM va ERP tizim yaratish Toshkentda, 9 mln so‘mdan | Webleaders',
          description: 'Biznesingizga moslangan CRM va ERP: mijozlar bazasi, bron, to‘lov va qarzdorlik hisobi, Telegram bot. Excel’dan ko‘chirib beramiz.'
        }
      },
      ru: {
        name: 'CRM и ERP',
        short: 'Клиенты, оплаты и сотрудники в одной системе вместо тетради и Excel.',
        price: 'от 9 млн сум',
        term: '1–2 месяца',
        title: 'Разработка CRM и ERP',
        lead: 'Собираем систему под ваш порядок работы. Лишних разделов нет, сотрудник разбирается в первый же день.',
        forWho: 'Бизнесу, который ведёт заказы, брони или оплаты в тетради, Excel и по памяти. Кто должен, какой день занят, кто звонил: всё видно в одном месте.',
        includes: [
          'Разбор ваших процессов и схема системы',
          'База клиентов и статусы заявок',
          'Отчёты по оплатам, долгам и доходу',
          'Календарь броней или работ',
          'Отдельные права для сотрудников',
          'Связка с Telegram-ботом, сайтом и платёжными системами'
        ],
        faq: [
          { q: 'Не дешевле ли готовая CRM?', a: 'Если процесс простой, готовой CRM хватит, и мы так и скажем. Своя система окупается, когда порядок работы особенный или нужно объединить несколько программ.' },
          { q: 'Данные из Excel перенесёте?', a: 'Да, перенесём списки клиентов и оплат в систему.' },
          { q: 'Сотрудники справятся?', a: 'При сдаче покажем команде вживую, как всё работает. На вопросы отвечаем весь срок поддержки.' }
        ],
        meta: {
          title: 'Разработка CRM и ERP в Ташкенте от 9 млн сум | Webleaders',
          description: 'CRM и ERP под ваш бизнес: база клиентов, бронирование, учёт оплат и долгов, Telegram-бот. Перенесём данные из Excel.'
        }
      },
      en: {
        name: 'CRM and ERP',
        short: 'Customers, payments and staff in one system instead of a notebook and Excel.',
        price: 'from 9M UZS',
        term: '1–2 months',
        title: 'CRM and ERP development',
        lead: 'We build the system around the way you already work. No spare sections, and staff understand it on day one.',
        forWho: 'Businesses that track orders, bookings or payments in a notebook, in Excel or from memory. Who owes money, which day is taken, who called: all in one place.',
        includes: [
          'A review of your processes and a system plan',
          'Customer base and request statuses',
          'Payment, debt and income reports',
          'Booking or work calendar',
          'Separate permissions for staff',
          'Links to a Telegram bot, your website and payment systems'
        ],
        faq: [
          { q: 'Isn’t a ready-made CRM cheaper?', a: 'If your process is simple, a ready-made CRM is enough and we will say so. Your own system pays off when the workflow is unusual or several programs need to be joined.' },
          { q: 'Can you move our data from Excel?', a: 'Yes, we move your customer and payment lists into the system.' },
          { q: 'Will our staff manage it?', a: 'We walk your team through it at handover and answer questions for the whole support period.' }
        ],
        meta: {
          title: 'Custom CRM and ERP development in Tashkent | Webleaders',
          description: 'CRM and ERP built around your business: customer base, bookings, payment and debt tracking, Telegram bot. We move your data from Excel.'
        }
      }
    }
  },
  {
    slug: 'mobil-ilova',
    cases: [],
    text: {
      uz: {
        name: 'Mobil ilova',
        short: 'iOS va Android uchun ilovalar. Mijoz sizni telefon ekranidan topadi.',
        price: 'topshiriqqa qarab',
        term: 'topshiriqqa qarab',
        title: 'Mobil ilova yaratish',
        lead: 'iPhone va Android uchun ilova ishlab chiqamiz. Avval bitta asosiy vazifani hal qiladigan birinchi versiyani chiqaramiz, keyin rivojlantiramiz.',
        forWho: 'Mijozlari tez-tez qaytib buyurtma beradigan biznes uchun: yetkazib berish, bron, ta’lim, sodiqlik dasturi. Odam yilda bir marta kirsa, yaxshi sayt arzonroq va foydaliroq.',
        includes: [
          'Ilova ssenariysi va ekranlar sxemasi',
          'iOS va Android uchun dizayn',
          'Ro‘yxatdan o‘tish, buyurtma va bildirishnomalar',
          'Server qismi va boshqaruv paneli',
          'App Store va Google Play’ga joylash',
          'Topshirilgandan keyin texnik yordam'
        ],
        faq: [
          { q: 'Ilova qancha turadi?', a: 'Narx ekranlar soni va server qismiga bog‘liq. Vazifani aytsangiz, bepul maslahatda taxminiy summa va muddatni aytamiz.' },
          { q: 'Menga ilova kerakmi yoki sayt yetadimi?', a: 'Mijoz oyiga bir necha marta qaytsa, ilova foyda beradi. Aks holda telefonga mos sayt bilan boshlashni maslahat beramiz.' },
          { q: 'iOS va Android alohida qilinadimi?', a: 'Ko‘p hollarda bitta kod ikkala tizimda ishlaydi, bu arzonroq. Alohida qilish kerak bo‘lsa, sababini tushuntiramiz.' }
        ],
        meta: {
          title: 'Mobil ilova yaratish Toshkentda: iOS va Android | Webleaders',
          description: 'iOS va Android uchun mobil ilova ishlab chiqamiz: dizayn, server qismi, boshqaruv paneli, App Store va Google Play’ga joylash.'
        }
      },
      ru: {
        name: 'Мобильное приложение',
        short: 'Приложения для iOS и Android. Клиент находит вас на экране телефона.',
        price: 'по техзаданию',
        term: 'по техзаданию',
        title: 'Разработка мобильных приложений',
        lead: 'Делаем приложения для iPhone и Android. Сначала выпускаем первую версию, которая решает одну главную задачу, затем развиваем.',
        forWho: 'Бизнесу, к которому часто возвращаются: доставка, бронирование, обучение, программа лояльности. Если клиент заходит раз в год, хороший сайт выгоднее.',
        includes: [
          'Сценарий приложения и схема экранов',
          'Дизайн для iOS и Android',
          'Регистрация, заказы и уведомления',
          'Серверная часть и панель управления',
          'Публикация в App Store и Google Play',
          'Поддержка после сдачи'
        ],
        faq: [
          { q: 'Сколько стоит приложение?', a: 'Цена зависит от числа экранов и серверной части. Расскажите задачу, и на бесплатной консультации назовём примерную сумму и срок.' },
          { q: 'Мне нужно приложение или хватит сайта?', a: 'Если клиент возвращается несколько раз в месяц, приложение окупится. Иначе советуем начать с сайта, удобного на телефоне.' },
          { q: 'iOS и Android делают отдельно?', a: 'Чаще всего один код работает на обеих системах, это дешевле. Если нужны отдельные версии, объясним почему.' }
        ],
        meta: {
          title: 'Разработка мобильных приложений iOS и Android | Webleaders',
          description: 'Мобильные приложения для iOS и Android: дизайн, серверная часть, панель управления, публикация в App Store и Google Play.'
        }
      },
      en: {
        name: 'Mobile apps',
        short: 'Apps for iOS and Android. Customers find you on their home screen.',
        price: 'depends on the brief',
        term: 'depends on the brief',
        title: 'Mobile app development',
        lead: 'We build apps for iPhone and Android. The first version solves one main task, and we grow it from there.',
        forWho: 'Businesses whose customers come back often: delivery, booking, education, loyalty programs. If people visit once a year, a good website is the better buy.',
        includes: [
          'App scenario and screen map',
          'Design for iOS and Android',
          'Sign-up, orders and notifications',
          'Server side and admin panel',
          'Publishing to the App Store and Google Play',
          'Support after handover'
        ],
        faq: [
          { q: 'How much does an app cost?', a: 'It depends on the number of screens and the server side. Tell us the task and we will give an estimate and a timeline in a free consultation.' },
          { q: 'Do I need an app, or is a website enough?', a: 'An app pays off when customers return several times a month. Otherwise we suggest starting with a website that works well on phones.' },
          { q: 'Are iOS and Android built separately?', a: 'Usually one codebase runs on both, which costs less. If separate versions are needed, we explain why.' }
        ],
        meta: {
          title: 'Mobile app development in Tashkent: iOS and Android | Webleaders',
          description: 'Mobile apps for iOS and Android: design, server side, admin panel, and publishing to the App Store and Google Play.'
        }
      }
    }
  },
  {
    slug: 'seo',
    cases: ['hilaledu', 'kochirish'],
    text: {
      uz: {
        name: 'SEO',
        short: 'Mijozlar Google va Yandex’da xizmatingizni qidirganda saytingiz chiqadi.',
        price: 'auditdan keyin',
        term: 'doimiy ish',
        title: 'Saytni Google’da ko‘tarish (SEO)',
        lead: 'Avval saytingiz nega chiqmayotganini topamiz. Keyin texnik xatolarni tuzatamiz va odamlar qidiradigan sahifalarni yozamiz.',
        forWho: 'Sayti bor, lekin arizalar faqat reklamadan keladigan biznes uchun. Reklama to‘xtasa ariza ham to‘xtaydi, qidiruvdan kelgan mijoz esa har bosish uchun pul so‘ramaydi.',
        includes: [
          'Texnik audit: tezlik, indekslash, xatolar',
          'Mijozlar yozadigan so‘zlar ro‘yxati',
          'Sarlavha, tavsif va sahifa tuzilmasini tuzatish',
          'Yangi xizmat sahifalari va maqolalar',
          'Google Business Profile va Search Console sozlamalari',
          'Har oy hisobot: qaysi so‘z qayerda turibdi'
        ],
        faq: [
          { q: 'Natija qachon ko‘rinadi?', a: 'Texnik tuzatishlar ta’siri odatda bir necha haftada, raqobatli so‘zlarda o‘sish bir necha oyda ko‘rinadi. Aniq o‘rinni hech kim kafolatlay olmaydi, biz ham bunday va’da bermaymiz.' },
          { q: 'Sayt tarifida SEO bormi?', a: 'Asosiy sozlamalar har bir saytda bor. Growth va Enterprise tariflariga chuqurroq SEO kiradi.' },
          { q: 'Rus tilida ham chiqsa bo‘ladimi?', a: 'Ha. Toshkentda ko‘p odam ruscha qidiradi, shuning uchun har bir til uchun alohida sahifa kerak.' }
        ],
        meta: {
          title: 'SEO xizmati Toshkentda: saytni Google’da ko‘tarish | Webleaders',
          description: 'SEO audit, texnik tuzatishlar, kalit so‘zlar va kontent. Saytingizni Google va Yandex’da o‘zbek va rus tillarida ko‘taramiz. Har oy hisobot.'
        }
      },
      ru: {
        name: 'SEO-продвижение',
        short: 'Сайт появляется, когда клиенты ищут вашу услугу в Google и Яндексе.',
        price: 'после аудита',
        term: 'постоянная работа',
        title: 'SEO-продвижение сайта',
        lead: 'Сначала выясняем, почему сайта нет в поиске. Затем исправляем технические ошибки и пишем страницы под то, что люди действительно ищут.',
        forWho: 'Бизнесу, у которого есть сайт, но заявки идут только из рекламы. Остановилась реклама, остановились и заявки, а клиент из поиска не стоит денег за каждый клик.',
        includes: [
          'Технический аудит: скорость, индексация, ошибки',
          'Список запросов, которые вводят ваши клиенты',
          'Правки заголовков, описаний и структуры страниц',
          'Новые страницы услуг и статьи',
          'Настройка Google Business Profile и Search Console',
          'Ежемесячный отчёт: какой запрос на каком месте'
        ],
        faq: [
          { q: 'Когда будет результат?', a: 'Эффект технических правок обычно виден через несколько недель, рост по конкурентным запросам через несколько месяцев. Точное место не гарантирует никто, и мы этого не обещаем.' },
          { q: 'Входит ли SEO в тариф сайта?', a: 'Базовые настройки есть в каждом сайте. В Growth и Enterprise входит более глубокое SEO.' },
          { q: 'Можно продвигаться и на узбекском?', a: 'Да. В Ташкенте ищут на обоих языках, поэтому под каждый нужны отдельные страницы.' }
        ],
        meta: {
          title: 'SEO-продвижение сайтов в Ташкенте | Webleaders',
          description: 'SEO-аудит, технические правки, подбор запросов и контент. Продвигаем сайты в Google и Яндексе на русском и узбекском. Отчёт каждый месяц.'
        }
      },
      en: {
        name: 'SEO',
        short: 'Your site shows up when customers search for your service on Google and Yandex.',
        price: 'after an audit',
        term: 'ongoing work',
        title: 'SEO: getting your site found on Google',
        lead: 'First we find out why the site is missing from search. Then we fix the technical errors and write pages for what people actually look for.',
        forWho: 'Businesses that have a website but only get requests from ads. When the ads stop, so do the requests, while a customer from search costs nothing per click.',
        includes: [
          'Technical audit: speed, indexing, errors',
          'A list of the phrases your customers type',
          'Fixes to titles, descriptions and page structure',
          'New service pages and articles',
          'Google Business Profile and Search Console setup',
          'A monthly report on where each phrase ranks'
        ],
        faq: [
          { q: 'When will I see results?', a: 'Technical fixes usually show within weeks, growth on competitive phrases within months. Nobody can guarantee an exact position, and we do not promise one.' },
          { q: 'Is SEO included in a website plan?', a: 'Every site ships with the basics. Growth and Enterprise include deeper SEO work.' },
          { q: 'Can the site rank in both Uzbek and Russian?', a: 'Yes. People in Tashkent search in both, so each language needs its own pages.' }
        ],
        meta: {
          title: 'SEO services in Tashkent, Uzbekistan | Webleaders',
          description: 'SEO audits, technical fixes, keyword research and content for Google and Yandex, in Uzbek, Russian and English. Monthly reports.'
        }
      }
    }
  },
  {
    slug: 'texnik-yordam',
    priceFrom: 500000,
    cases: [],
    text: {
      uz: {
        name: 'Texnik yordam',
        short: 'Hosting, zaxira nusxa, xavfsizlik va kichik o‘zgartirishlar bizning zimmamizda.',
        price: 'oyiga 500 ming so‘m',
        term: 'har oy',
        title: 'Saytga texnik yordam',
        lead: 'Sayt ishlab turishi bizning ishimiz. Domen muddati, zaxira nusxa va yangilanishlarni kuzatamiz, kichik o‘zgarishlarni o‘zimiz kiritamiz.',
        forWho: 'Dasturchisi yo‘q biznes uchun. Domen muddati tugab sayt o‘chib qolishi yoki forma ishlamay arizalar yo‘qolishi ko‘pincha hech kim qaramagani uchun bo‘ladi.',
        includes: [
          'Hosting va domen muddatini nazorat qilish',
          'Muntazam zaxira nusxa',
          'Xavfsizlik yangilanishlari',
          'Sayt ishlashini kuzatish',
          'Matn, narx va rasm almashtirish kabi kichik ishlar',
          'Telegram orqali tezkor aloqa'
        ],
        faq: [
          { q: 'Boshqa studiya qilgan saytni olasizmi?', a: 'Avval kodini ko‘ramiz. Sayt xavfsiz va tushunarli bo‘lsa olamiz, bo‘lmasa nima tuzatish kerakligini aytamiz.' },
          { q: 'Majburiymi?', a: 'Yo‘q. Sayt bilan birga 1 oydan 6 oygacha yordam tarifga kiradi. Keyin davom etish o‘zingizga bog‘liq.' },
          { q: 'Katta o‘zgarish ham shunga kiradimi?', a: 'Yangi sahifa yoki yangi funksiya alohida hisoblanadi. Boshlashdan oldin narxini aytamiz.' }
        ],
        meta: {
          title: 'Saytga texnik yordam, oyiga 500 ming so‘m | Webleaders',
          description: 'Sayt uchun texnik yordam: hosting, domen, zaxira nusxa, xavfsizlik yangilanishlari va kichik o‘zgartirishlar. Oyiga 500 ming so‘m.'
        }
      },
      ru: {
        name: 'Техподдержка',
        short: 'Хостинг, резервные копии, безопасность и мелкие правки берём на себя.',
        price: '500 тыс. сум в месяц',
        term: 'каждый месяц',
        title: 'Техническая поддержка сайта',
        lead: 'Чтобы сайт работал, отвечаем мы. Следим за сроком домена, копиями и обновлениями, а мелкие правки вносим сами.',
        forWho: 'Бизнесу без своего программиста. Сайт пропадает из-за просроченного домена, заявки теряются из-за сломанной формы: чаще всего потому, что никто не смотрел.',
        includes: [
          'Контроль срока домена и хостинга',
          'Регулярные резервные копии',
          'Обновления безопасности',
          'Наблюдение за работой сайта',
          'Мелкие правки: тексты, цены, фото',
          'Быстрая связь в Telegram'
        ],
        faq: [
          { q: 'Возьмёте сайт, который делала другая студия?', a: 'Сначала посмотрим код. Если сайт безопасен и понятен, возьмём. Если нет, скажем, что нужно исправить.' },
          { q: 'Это обязательно?', a: 'Нет. В тариф сайта уже входит от 1 до 6 месяцев поддержки. Продолжать или нет, решаете вы.' },
          { q: 'Крупные изменения тоже входят?', a: 'Новая страница или функция считается отдельно. Цену называем до начала работы.' }
        ],
        meta: {
          title: 'Техподдержка сайта в Ташкенте, 500 тыс. сум в месяц | Webleaders',
          description: 'Поддержка сайтов: хостинг, домен, резервные копии, обновления безопасности и мелкие правки. 500 тыс. сум в месяц.'
        }
      },
      en: {
        name: 'Support',
        short: 'We take care of hosting, backups, security and small changes.',
        price: '500,000 UZS a month',
        term: 'monthly',
        title: 'Website support',
        lead: 'Keeping the site running is our job. We watch the domain, backups and updates, and make small changes for you.',
        forWho: 'Businesses without their own developer. Sites go dark over an expired domain and requests vanish behind a broken form, usually because nobody was looking.',
        includes: [
          'Tracking domain and hosting expiry',
          'Regular backups',
          'Security updates',
          'Watching that the site is up',
          'Small changes to text, prices and photos',
          'Quick contact over Telegram'
        ],
        faq: [
          { q: 'Will you take on a site another studio built?', a: 'We look at the code first. If it is safe and readable we take it on. If not, we tell you what needs fixing.' },
          { q: 'Is it required?', a: 'No. Every website plan already includes 1 to 6 months of support. Whether to continue is up to you.' },
          { q: 'Are big changes included?', a: 'A new page or feature is priced separately. We tell you the price before starting.' }
        ],
        meta: {
          title: 'Website support, 500,000 UZS a month | Webleaders',
          description: 'Website support in Uzbekistan: hosting, domain, backups, security updates and small changes for 500,000 UZS a month.'
        }
      }
    }
  }
]

export const getService = (slug: string) => services.find(s => s.slug === slug)
