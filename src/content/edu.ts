/** "O'quv markazlari uchun" sahifasi: o'zbekcha va ruscha. */
const uz = {
  meta: {
    title: 'O‘quv markazi uchun sayt va CRM, 2,5 mln so‘mdan | Webleaders',
    description: 'O‘quv markazlari uchun sayt, qabul formasi, talaba va to‘lov hisobi. Vizitka 2,5 mln, Markaz+ 6,5 mln, to‘liq avtomatlashtirish 14 mln so‘mdan.'
  },
  crumb: 'O‘quv markazlari uchun',
  title: 'Har oy qancha o‘quvchini javobsiz qoldiryapsiz?',
  lead: 'O‘quv markazlari uchun sayt va qabul tizimi quramiz. Ariza tunda ham qabul qilinadi, Telegram’ingizga tushadi va panelda hisobga olinadi.',
  cta: 'Bepul tahlil olish',
  painsTitle: 'So‘rov yetarli, ular qabul jarayonida yo‘qoladi',
  pains: [
    { t: 'Kechqurun yozgan ota-ona ertalabgacha javob kutadi', d: 'Ota-onalar ish kunidan keyin qidiradi. Tongda javob berganingizda ular boshqa markazga yozilgan bo‘lishi mumkin.' },
    { t: 'Qo‘ng‘iroqlar daftarda qoladi', d: 'Administrator qo‘lda yozadi, bir qismi tushib qoladi. Kim qo‘ng‘iroq qilgani va kimga qaytish kerakligi noaniq.' },
    { t: 'To‘lov va qarzdorlik tarqoq', d: 'Kim to‘lagan, kim qarzdor, qaysi guruhda nechta o‘quvchi bor: hammasi turli Excel fayllarda.' },
    { t: 'Markazingiz Google’da ko‘rinmaydi', d: '“Toshkentda IELTS kursi” deb qidirgan odam Instagram sahifangizni deyarli topmaydi.' }
  ],
  solutionTitle: 'Nima quramiz',
  solutions: [
    { t: 'Markaz sayti', d: 'Kurslar, narxlar, o‘qituvchilar, natijalar va filiallar. Telefonda qulay ochiladi.' },
    { t: 'Qabul formasi va Telegram', d: 'O‘quvchi istalgan vaqtda ariza qoldiradi, xabar darhol guruhingizga tushadi.' },
    { t: 'Arizalar va talabalar paneli', d: 'Har bir ariza holati ko‘rinadi: yangi, qo‘ng‘iroq qilindi, sinov darsi, yozildi. Guruh, davomat va to‘lov shu yerda.' },
    { t: 'Google va Yandex', d: 'Tezlik, sahifa tuzilmasi va manzil belgilarini sozlaymiz. Markazingiz nomi va yo‘nalishi bo‘yicha topiladi.' }
  ],
  plansTitle: 'Markazingiz hajmiga qarab',
  plans: [
    { id: 'vizitka', name: 'Vizitka', price: '2,5 mln', unit: 'so‘mdan', term: '5 ish kuni', desc: 'Yangi yoki kichik markaz uchun.', features: ['Bir sahifali sayt', 'Kurslar, narxlar va o‘qituvchilar', 'Qabul formasi, xabar Telegram’ga', 'Telefonga to‘liq moslash', 'Asosiy SEO', '1 oy texnik yordam'] },
    { id: 'markaz', name: 'Markaz+', price: '6,5 mln', unit: 'so‘mdan', term: '2–3 hafta', desc: 'Bir nechta yo‘nalishi bor, o‘sayotgan markaz uchun.', features: ['Kurslar, blog va filiallar sahifalari', 'Kurs va narxni o‘zingiz o‘zgartiradigan panel', 'Arizalar hisobi: yangidan yozilgangacha', 'O‘zbek va rus tillari', 'To‘liq SEO va tezlik', 'Domen va hosting birinchi yil bizdan', '3 oy texnik yordam'] },
    { id: 'avto', name: 'Avtomatlashtirish', price: '14 mln', unit: 'so‘mdan', term: '4–6 hafta', desc: 'Filiallar tarmog‘i va to‘liq hisob uchun.', features: ['Markaz+ dagi hamma narsa', 'Talaba, guruh va davomat hisobi', 'To‘lov, qarzdorlik va kvitansiya', 'O‘qituvchi ish haqi hisobi', 'Telegram bot: jadval va to‘lov eslatmasi', 'Rahbar, administrator va o‘qituvchi uchun ruxsatlar', '6 oy shaxsiy menejer'] }
  ],
  casesTitle: 'Ta’lim sohasidagi ishlarimiz',
  faqTitle: 'Savollar',
  faq: [
    { q: 'Bizda Instagram bor, sayt nimaga kerak?', a: 'Algoritm o‘zgarsa yoki sahifa bloklansa, auditoriya bilan aloqa uziladi. Sayt esa sizniki. Google’da kurs qidirgan odam ham Instagram sahifangizni deyarli topmaydi.' },
    { q: 'Panelni administratorimiz ishlata oladimi?', a: 'Ha. Topshirishda administratoringizga jonli o‘rgatamiz va video qo‘llanma qoldiramiz.' },
    { q: 'O‘quv markazi uchun sayt qancha turadi?', a: 'Vizitka 2,5 mln so‘mdan, 5 ish kuni. Markaz+ 6,5 mln so‘mdan, 2–3 hafta. Avtomatlashtirish 14 mln so‘mdan, 4–6 hafta.' },
    { q: 'Muddatni buzsangiz nima bo‘ladi?', a: 'Muddat shartnomada yoziladi. Biz sababsiz kechiktirsak, kompensatsiya to‘laymiz.' },
    { q: 'Keyin yangi kurs qo‘sha olamanmi?', a: 'Markaz+ va Avtomatlashtirish paketlarida kurs, narx, o‘qituvchi va yangilikni panel orqali o‘zingiz qo‘shasiz.' }
  ],
  formTitle: 'Markazingizni bepul tahlil qilamiz',
  formLead: '30 daqiqalik suhbatda qabul jarayoningizni ko‘ramiz, o‘quvchi qayerda yo‘qolayotganini va qaysi paket mosligini aytamiz.',
  need: 'Qaysi paket qiziq?',
  center: 'O‘quv markazi nomi'
}

const ru: typeof uz = {
  meta: {
    title: 'Сайт и CRM для учебного центра от 2,5 млн сум | Webleaders',
    description: 'Сайт, форма приёма, учёт учеников и оплат для учебных центров. Визитка от 2,5 млн, Центр+ от 6,5 млн, полная автоматизация от 14 млн сум.'
  },
  crumb: 'Для учебных центров',
  title: 'Сколько учеников каждый месяц не дожидаются ответа?',
  lead: 'Делаем сайты и систему приёма для учебных центров. Заявка принимается и ночью, приходит в ваш Telegram и сохраняется в панели.',
  cta: 'Получить бесплатный разбор',
  painsTitle: 'Заявок хватает, они теряются на приёме',
  pains: [
    { t: 'Родитель написал вечером и ждёт до утра', d: 'Родители ищут курсы после работы. Пока вы ответите утром, они могут записаться в другой центр.' },
    { t: 'Звонки остаются в тетради', d: 'Администратор пишет от руки, часть записей теряется. Непонятно, кто звонил и кому перезвонить.' },
    { t: 'Оплаты и долги разбросаны', d: 'Кто заплатил, кто должен, сколько учеников в группе: всё в разных файлах Excel.' },
    { t: 'Центра не видно в Google', d: 'Кто ищет «курсы IELTS в Ташкенте», почти никогда не попадает на страницу в Instagram.' }
  ],
  solutionTitle: 'Что мы делаем',
  solutions: [
    { t: 'Сайт центра', d: 'Курсы, цены, преподаватели, результаты и филиалы. Удобно открывать с телефона.' },
    { t: 'Форма приёма и Telegram', d: 'Ученик оставляет заявку в любое время, сообщение сразу приходит в вашу группу.' },
    { t: 'Панель заявок и учеников', d: 'Виден статус каждой заявки: новая, позвонили, пробный урок, записан. Там же группы, посещаемость и оплаты.' },
    { t: 'Google и Яндекс', d: 'Настраиваем скорость, структуру и адресные данные. Центр находят по названию и направлению.' }
  ],
  plansTitle: 'Под размер вашего центра',
  plans: [
    { id: 'vizitka', name: 'Визитка', price: '2,5 млн', unit: 'сум и выше', term: '5 рабочих дней', desc: 'Для нового или небольшого центра.', features: ['Одностраничный сайт', 'Курсы, цены и преподаватели', 'Форма приёма, заявки в Telegram', 'Полная адаптация под телефон', 'Базовое SEO', '1 месяц поддержки'] },
    { id: 'markaz', name: 'Центр+', price: '6,5 млн', unit: 'сум и выше', term: '2–3 недели', desc: 'Для растущего центра с несколькими направлениями.', features: ['Страницы курсов, блога и филиалов', 'Панель, где вы сами меняете курсы и цены', 'Учёт заявок от новой до записи', 'Узбекский и русский языки', 'Полное SEO и скорость', 'Домен и хостинг на первый год от нас', '3 месяца поддержки'] },
    { id: 'avto', name: 'Автоматизация', price: '14 млн', unit: 'сум и выше', term: '4–6 недель', desc: 'Для сети филиалов и полного учёта.', features: ['Всё из пакета Центр+', 'Учёт учеников, групп и посещаемости', 'Оплаты, долги и квитанции', 'Расчёт зарплаты преподавателей', 'Telegram-бот: расписание и напоминания об оплате', 'Права для директора, администратора и преподавателя', '6 месяцев личный менеджер'] }
  ],
  casesTitle: 'Наши работы в образовании',
  faqTitle: 'Вопросы',
  faq: [
    { q: 'У нас есть Instagram, зачем сайт?', a: 'Если изменится алгоритм или страницу заблокируют, связь с аудиторией пропадёт. Сайт принадлежит вам. К тому же тот, кто ищет курсы в Google, редко попадает в Instagram.' },
    { q: 'Справится ли с панелью наш администратор?', a: 'Да. При сдаче обучим администратора вживую и оставим видеоинструкцию.' },
    { q: 'Сколько стоит сайт для учебного центра?', a: 'Визитка от 2,5 млн сум, 5 рабочих дней. Центр+ от 6,5 млн сум, 2–3 недели. Автоматизация от 14 млн сум, 4–6 недель.' },
    { q: 'Что будет, если вы сорвёте срок?', a: 'Срок прописан в договоре. Если задержим без причины, выплатим компенсацию.' },
    { q: 'Смогу ли я потом добавить новый курс?', a: 'В пакетах Центр+ и Автоматизация курсы, цены, преподавателей и новости вы добавляете сами через панель.' }
  ],
  formTitle: 'Бесплатно разберём ваш центр',
  formLead: 'За 30 минут посмотрим, как устроен приём, покажем, где теряются ученики, и подскажем подходящий пакет.',
  need: 'Какой пакет интересен?',
  center: 'Название центра'
}

export const EDU_LANGS = ['uz', 'ru'] as const
export type EduLang = (typeof EDU_LANGS)[number]
export type EduText = typeof uz
export const edu: Record<EduLang, EduText> = { uz, ru }
