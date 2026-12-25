# Webleaders — Kompaniya Sayti

Toshkentdagi Webleaders IT-kompaniyasining rasmiy sayti. Next.js (App Router) asosida qurilgan ko'p sahifali, SEO-optimallashtirilgan, 3 tilli (UZ/RU/EN) sayt.

## Sahifalar

O'zbekcha sahifalar prefikssiz, ruscha `/ru/...`, inglizcha `/en/...` manzilda turadi. Har bir til alohida sahifa, Google uchalasini ham indekslaydi.

| Sahifa | Yo'l | Tavsif |
|---|---|---|
| Bosh sahifa | `/` | Ishlar, xizmatlar, jarayon, narxlar, savollar, ariza |
| Xizmatlar | `/services` | Xizmatlar ro'yxati va ish jarayoni |
| Xizmat sahifasi | `/services/[slug]` | 6 ta xizmatning har biri uchun: narx, muddat, nimalar kiradi, ishlar, savollar |
| Portfolio | `/portfolio` | Barcha loyihalar, yo'nalish bo'yicha filtr |
| Loyiha sahifasi | `/portfolio/[slug]` | Mijoz brendi rangida |
| Narxlar | `/pricing` | Tariflar. Tugma `/contact?plan=...` ga olib boradi, forma to'lib turadi |
| Aloqa | `/contact` | Forma va kontaktlar |
| O'quv markazlari | `/oquv-markazlar` | Nisha sahifasi (faqat uz va ru) |
| Ramazon aksiyasi | `/ramadan` | Mavsumiy sahifa, qidiruvdan yopilgan |

## Nima qayerda

| Nimani o'zgartirish kerak | Fayl |
|---|---|
| Telefon, Telegram, ijtimoiy tarmoqlar | `src/lib/site.ts` |
| Umumiy matnlar, narxlar, savollar, title va description | `src/i18n/uz.ts`, `ru.ts`, `en.ts` |
| Xizmat sahifalari | `src/content/services.ts` |
| O'quv markazlari sahifasi | `src/content/edu.ts` |
| Portfolio | `src/data/projects.ts` yoki Telegram bot |
| Ranglar va shrift o'lchamlari | `src/app/globals.css` |

Portfolioga loyiha qo'shganda `color: { bg, fg }` ga mijozning brend rangini yozing. Berilmasa karta yashil chiqadi.

Matnlar katta o'zgarganda `src/lib/seo.tsx` dagi `CONTENT_UPDATED` sanasini ham yangilang: sitemap shu sanani Google'ga beradi.

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Muhit o'zgaruvchilari (.env)

```env
# Buyurtma formalari va portfolio bot uchun (majburiy)
TELEGRAM_BOT_TOKEN=123456:ABC...
TELEGRAM_CHAT_ID=-100123456789

# Portfolio botni boshqara oladigan adminlar (ixtiyoriy, vergul bilan;
# berilmasa TELEGRAM_CHAT_ID ishlatiladi)
TELEGRAM_ADMIN_IDS=123456789,987654321

# Webhook xavfsizligi uchun maxfiy kalit (berilmasa /api/telegram?diag=1 yopiq turadi)
TELEGRAM_WEBHOOK_SECRET=har-qanday-maxfiy-satr

# Vercel'da portfolio saqlash uchun GitHub rejimi (serverless'da MAJBURIY):
# token'ga repo yozish huquqi kerak (Contents: Read and write)
GITHUB_TOKEN=ghp_...
GITHUB_REPO=username/company-site
```

## 🤖 Telegram orqali portfolio qo'shish

Sayt portfoliosini Telegram botdan boshqarish mumkin. Bir marta sozlanadi:

### 1. Webhook o'rnatish

Deploy'dan keyin (domen ishlagach) quyidagini bir marta bajaring:

```bash
curl "https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://webleaders.uz/api/telegram&secret_token=<TELEGRAM_WEBHOOK_SECRET>"
```

### 2. Bot buyruqlari (faqat adminlar uchun)

| Buyruq | Vazifa |
|---|---|
| `/yangi` | Yangi loyiha qoralamasini boshlash |
| `Nomi: ...` | Maydonlarni to'ldirish (Nomi, Kategoriya, Tavsif, Stack, URL, Yil) |
| 📸 rasm | Rasm qo'shish (1-6 ta) |
| `/korish` | Qoralama holatini ko'rish |
| `/saqlash` | Loyihani saytga chiqarish |
| `/bekor` | Qoralamani bekor qilish |
| `/royxat` | Bot orqali qo'shilgan loyihalar |
| `/ochirish slug` | Loyihani o'chirish |

Misol:

```
/yangi
Nomi: Yangi Loyiham
Kategoriya: E-commerce
Tavsif: Onlayn do'kon platformasi
Stack: Next.js, Tailwind, Payme
URL: https://misol.uz
```
keyin rasmlarni yuboring va `/saqlash` deb yozing. Sayt 1-2 daqiqada yangilanadi.

### Saqlash rejimi

- **Vercel'da**: `GITHUB_TOKEN` + `GITHUB_REPO` berilsa, bot ma'lumot va rasmlarni to'g'ridan-to'g'ri repoga commit qiladi — Vercel avtomatik qayta deploy qiladi. Serverless muhitda bu yagona ishonchli usul.
- **VPS/lokal**: hech narsa berilmasa `data/portfolio.json` va `public/uploads/` ga yoziladi.

## SEO

- Uch til alohida manzilda, `hreflang` va `canonical` bilan bog'langan
- Har sahifada alohida `title`, `description` va ulashish rasmi (`public/og-uz.png`, `og-ru.png`, `og-en.png`)
- `sitemap.xml` hamma til, xizmat va loyihalarni o'zi yig'adi
- JSON-LD: ProfessionalService, WebSite, Service, ItemList, CreativeWork, FAQPage, BreadcrumbList
- `www.webleaders.uz` asosiy domenga yo'naltiriladi
