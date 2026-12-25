import type { Dict } from './uz'

const en: Dict = {
  nav: {
    home: 'Home',
    services: 'Services',
    work: 'Work',
    pricing: 'Pricing',
    contact: 'Contact',
    cta: 'Start a project',
    call: 'Call',
    telegram: 'Telegram',
    menu: 'Menu',
    close: 'Close',
    lang: 'Language',
    skip: 'Skip to content'
  },
  hero: {
    title: 'We build websites that sell',
    lead: 'Websites, online stores, CRM systems and mobile apps, made in Tashkent. Price and deadline go into the contract.',
    cta: 'Discuss your project',
    strip: 'Websites we have built'
  },
  work: {
    title: 'Our work',
    lead: 'Each one was built for a real business. Most of them you can open right now.',
    all: 'All projects',
    open: 'Open the site',
    about: 'About the project',
    stack: 'Technology',
    year: 'Year',
    type: 'Type',
    others: 'Other projects',
    order: 'I need something similar',
    screen: 'screen',
    filters: { all: 'All', web: 'Websites', ecommerce: 'Stores', crm: 'CRM and booking', education: 'Education' }
  },
  services: {
    title: 'Services',
    lead: 'From a single page to a full system. Not sure what you need? Call us and we will work it out together.',
    price: 'Price',
    term: 'Timeline',
    includes: 'What you get',
    forWho: 'Who it is for',
    cases: 'Our work in this area',
    other: 'Other services',
    more: 'Details'
  },
  process: {
    title: 'Price, deadline and liability are written into the contract',
    lead: 'More than 5 years in business and more than 40 projects delivered. If we miss the deadline, we pay compensation.',
    steps: [
      { t: 'Research', d: 'We study your business, competitors and customers, then write the brief and the plan.' },
      { t: 'Design', d: 'We design around your brand and keep refining until you approve it.' },
      { t: 'Development', d: 'We build the site and show you what is ready every week.' },
      { t: 'Launch', d: 'We test, set up the domain, hosting and SEO, and stay on for support.' }
    ]
  },
  pricing: {
    title: 'Pricing',
    lead: 'No hidden fees. The exact amount is fixed in the contract once the brief is agreed.',
    popular: 'Most chosen',
    choose: 'Choose',
    note: 'When the support period ends you can continue for 500,000 UZS a month: hosting, backups, security updates and small changes. It is optional.',
    plans: [
      {
        id: 'start',
        name: 'Start',
        price: '1.5M',
        unit: 'UZS and up',
        term: '3–5 working days',
        desc: 'One page for a personal brand or a small business.',
        features: ['Landing page, 1 page', 'Fully adapted for phones', 'Requests go to Telegram or email', '1 month of support']
      },
      {
        id: 'growth',
        name: 'Growth',
        price: '4.5M',
        unit: 'UZS and up',
        term: '2–3 weeks',
        desc: 'A complete website for a growing company.',
        features: ['Company website, 5 pages or more', 'Admin panel (CMS)', 'SEO and speed optimization', 'Domain and hosting included for the first year', '3 months of support']
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: '9M',
        unit: 'UZS and up',
        term: '1–2 months',
        desc: 'Online stores, CRM and complex systems.',
        features: ['Online store or catalog', 'Payme and Click payments', 'CRM or ERP integration', 'Uzbek, Russian and English', 'Domain and hosting included for the first year', '6 months with a personal manager']
      }
    ]
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'How long does a website take?', a: 'A landing page takes 3–5 working days, a company website 2–3 weeks, a CRM or online store 1–2 months. The exact deadline goes into the contract after the brief.' },
      { q: 'How do payments work?', a: 'Usually 50% at the start and 50% on delivery. Larger projects are paid in stages. Cash, card or bank transfer all work.' },
      { q: 'Who covers the domain and hosting?', a: 'On Growth and Enterprise we cover both for the first year. After that we help you renew and configure them.' },
      { q: 'Will my site show up on Google?', a: 'Yes. Every site ships with meta tags, a sitemap and speed tuning. Growth and Enterprise include deeper SEO work.' },
      { q: 'Can I edit the site myself?', a: 'On Growth and Enterprise you change text, photos and news in the admin panel. We handle anything more complex.' }
    ]
  },
  contact: {
    title: 'Let’s talk about your project',
    lead: 'Leave your number. During working hours we call back within 15 minutes with a price and a timeline. The consultation is free.',
    hours: 'Monday to Saturday, 9:00–19:00',
    address: 'Yashnobod district, Tashkent',
    name: 'Your name',
    phone: 'Phone number',
    need: 'What do you need?',
    unsure: 'Not sure yet',
    message: 'Comment',
    optional: 'optional',
    planPrefix: 'Plan',
    refPrefix: 'Similar project',
    send: 'Send',
    sending: 'Sending',
    ok: 'We got your request',
    okText: 'We will call you soon. Prefer not to wait? Call us:',
    errName: 'Enter your name',
    errPhone: 'Enter the full number: +998 and 9 digits',
    err: 'Your request was not sent. Try again or call us:'
  },
  footer: {
    desc: 'A web studio in Tashkent. Websites, online stores, CRM systems and mobile apps.',
    pages: 'Pages',
    contact: 'Contact',
    edu: 'For education centers'
  },
  meta: {
    home: {
      title: 'Web development in Tashkent, Uzbekistan | Webleaders',
      description: 'Websites, online stores, CRM systems and mobile apps built in Tashkent. Landing pages in 3–5 working days, from 1.5M UZS. Deadline in the contract.'
    },
    services: {
      title: 'Services: websites, online stores, CRM, apps, SEO | Webleaders',
      description: 'What Webleaders does: websites, online stores, CRM and ERP, mobile apps, SEO and support. Price, timeline and scope for each service.'
    },
    work: {
      title: 'Portfolio: websites and systems we built | Webleaders',
      description: 'Oloy Meva, Hilal Edu, ToyBron, Lutsente and more. Websites, online stores and CRM systems built by Webleaders in Uzbekistan.'
    },
    pricing: {
      title: 'Website cost in Uzbekistan 2026: from 1.5M UZS | Webleaders',
      description: 'Landing pages from 1.5M, company websites from 4.5M, online stores and CRM from 9M UZS. What each plan includes and how long it takes.'
    },
    contact: {
      title: 'Contact and project requests | Webleaders',
      description: 'Reach Webleaders: +998 20 012 77 07, Telegram @webleadersuz. Yashnobod district, Tashkent. Monday to Saturday, 9:00–19:00.'
    }
  }
}

export default en
