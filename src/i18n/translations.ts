export const languages = {
  pl: 'Polski',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'pl';

export const t = {
  pl: {
    // Nav
    'nav.services': 'Uslugi',
    'nav.portfolio': 'Portfolio',
    'nav.about': 'O nas',
    'nav.contact': 'Kontakt',
    'nav.cta': 'Porozmawiajmy',

    // Hero
    'hero.badge': 'AI & Automatyzacja dla biznesu',
    'hero.title.1': 'Tworzymy',
    'hero.title.2': 'inteligentne rozwiazania',
    'hero.title.3': 'dla Twojej firmy',
    'hero.subtitle': 'Automatyzacja procesow, aplikacje AI, agenci cyfrowi i systemy zarzadzania informacjami. Przyspieszamy Twoj biznes, obnizamy koszty i sprawiamy, ze praca staje sie przyjemnoscia.',
    'hero.cta.primary': 'Bezplatna konsultacja',
    'hero.cta.secondary': 'Zobacz nasze realizacje',

    // Stats
    'stats.projects': 'Zrealizowanych projektow',
    'stats.automation': 'Zautomatyzowanych procesow',
    'stats.satisfaction': 'Zadowolonych klientow',
    'stats.time': 'Sredni czas wdrozenia',
    'stats.time.value': '2 tyg.',

    // Services
    'services.badge': 'Co oferujemy',
    'services.title': 'Rozwiazania AI dopasowane do Twoich potrzeb',
    'services.subtitle': 'Od prostej automatyzacji po zaawansowane systemy agentow AI — pomagamy firmom wykorzystac pelny potencjal sztucznej inteligencji.',

    'services.automation.title': 'Automatyzacja AI',
    'services.automation.desc': 'Eliminujemy powtarzalne zadania. Automatyczne przetwarzanie dokumentow, e-maili, raportow i danych. Oszczednosc czasu i pieniedzy od pierwszego dnia.',
    'services.automation.features': 'Przetwarzanie dokumentow|Automatyzacja e-mail|Generowanie raportow|Integracje systemow',

    'services.apps.title': 'Aplikacje AI',
    'services.apps.desc': 'Budujemy dedykowane aplikacje webowe i mobilne z wbudowana sztuczna inteligencja. Od chatbotow po pelne systemy zarzadzania.',
    'services.apps.features': 'Aplikacje webowe|Aplikacje mobilne|Panele zarzadzania|Systemy CRM',

    'services.agents.title': 'Agenci AI',
    'services.agents.desc': 'Cyfrowi asystenci, ktorzy rozumieja kontekst Twojego biznesu. Odpowiadaja na pytania, analizuja dane i podejmuja decyzje.',
    'services.agents.features': 'Asystenci biznesowi|Analiza dokumentow|Wsparcie klienta|Automatyczne raporty',

    'services.data.title': 'Zarzadzanie informacjami',
    'services.data.desc': 'Inteligentne systemy organizacji wiedzy firmy. Wyszukiwanie, analiza i przetwarzanie danych w jednym miejscu.',
    'services.data.features': 'Bazy wiedzy|Wyszukiwanie AI|Analiza danych|Dashboardy',

    // Portfolio
    'portfolio.badge': 'Nasze realizacje',
    'portfolio.title': 'Projekty, ktore mowia same za siebie',
    'portfolio.subtitle': 'Kazdy projekt to unikalne rozwiazanie dopasowane do potrzeb klienta.',

    // About
    'about.badge': 'O Creon Labs',
    'about.title': 'Technologia w sluzbie biznesu',
    'about.p1': 'Creon Labs to zespol inzynierow i specjalistow AI, ktorzy lacza najnowsze technologie z praktycznymi potrzebami biznesu.',
    'about.p2': 'Wierzymy, ze sztuczna inteligencja nie powinna byc zarezerwowana dla korporacji. Kazda firma, niezaleznie od wielkosci, moze czerpac korzysci z automatyzacji i inteligentnych systemow.',
    'about.p3': 'Nasze podejscie? Sluchamy, projektujemy, wdrazamy. Zadnych zbednych komplikacji — tylko rozwiazania, ktore dzialaja i przynasza realne rezultaty.',

    // Benefits
    'benefits.title': 'Dlaczego AI zmienia gre?',
    'benefits.speed.title': 'Szybkosc',
    'benefits.speed.desc': 'Procesy, ktore zajmowaly godziny, teraz trwaja minuty.',
    'benefits.cost.title': 'Oszczednosci',
    'benefits.cost.desc': 'Redukcja kosztow operacyjnych nawet o 60%.',
    'benefits.quality.title': 'Jakosc',
    'benefits.quality.desc': 'AI nie popelnia bledow zmeczenia — stala, wysoka jakosc.',
    'benefits.joy.title': 'Przyjemnosc z pracy',
    'benefits.joy.desc': 'Zespol skupia sie na kreatywnych zadaniach, nie na rutynie.',

    // Contact
    'contact.badge': 'Kontakt',
    'contact.title': 'Porozmawiajmy o Twoim projekcie',
    'contact.subtitle': 'Bezplatna konsultacja — opowiedz nam o swoich potrzebach, a zaproponujemy rozwiazanie.',
    'contact.name': 'Imie i nazwisko',
    'contact.email': 'E-mail',
    'contact.message': 'Opisz swoj projekt lub potrzeby',
    'contact.send': 'Wyslij wiadomosc',
    'contact.info.email': 'kontakt@creonlabs.com',
    'contact.info.response': 'Odpowiadamy w ciagu 24h',

    // Footer
    'footer.desc': 'Inteligentne rozwiazania AI dla biznesu. Automatyzacja, aplikacje, agenci cyfrowi.',
    'footer.links': 'Linki',
    'footer.rights': 'Wszelkie prawa zastrzezone.',
  },
  en: {
    // Nav
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cta': "Let's talk",

    // Hero
    'hero.badge': 'AI & Automation for business',
    'hero.title.1': 'We build',
    'hero.title.2': 'intelligent solutions',
    'hero.title.3': 'for your business',
    'hero.subtitle': 'Process automation, AI applications, digital agents, and information management systems. We accelerate your business, reduce costs, and make work more enjoyable.',
    'hero.cta.primary': 'Free consultation',
    'hero.cta.secondary': 'See our work',

    // Stats
    'stats.projects': 'Projects delivered',
    'stats.automation': 'Processes automated',
    'stats.satisfaction': 'Client satisfaction',
    'stats.time': 'Avg. delivery time',
    'stats.time.value': '2 weeks',

    // Services
    'services.badge': 'What we offer',
    'services.title': 'AI solutions tailored to your needs',
    'services.subtitle': 'From simple automation to advanced AI agent systems — we help businesses unlock the full potential of artificial intelligence.',

    'services.automation.title': 'AI Automation',
    'services.automation.desc': 'We eliminate repetitive tasks. Automatic processing of documents, emails, reports, and data. Time and money savings from day one.',
    'services.automation.features': 'Document processing|Email automation|Report generation|System integrations',

    'services.apps.title': 'AI Applications',
    'services.apps.desc': 'We build custom web and mobile applications with built-in AI. From chatbots to complete management systems.',
    'services.apps.features': 'Web apps|Mobile apps|Admin panels|CRM systems',

    'services.agents.title': 'AI Agents',
    'services.agents.desc': 'Digital assistants that understand your business context. They answer questions, analyze data, and make decisions.',
    'services.agents.features': 'Business assistants|Document analysis|Customer support|Auto reports',

    'services.data.title': 'Information Management',
    'services.data.desc': 'Intelligent knowledge management systems for your company. Search, analyze, and process data in one place.',
    'services.data.features': 'Knowledge bases|AI search|Data analytics|Dashboards',

    // Portfolio
    'portfolio.badge': 'Our work',
    'portfolio.title': 'Projects that speak for themselves',
    'portfolio.subtitle': 'Each project is a unique solution tailored to client needs.',

    // About
    'about.badge': 'About Creon Labs',
    'about.title': 'Technology at the service of business',
    'about.p1': 'Creon Labs is a team of engineers and AI specialists who combine cutting-edge technology with practical business needs.',
    'about.p2': 'We believe artificial intelligence should not be reserved for corporations. Every business, regardless of size, can benefit from automation and intelligent systems.',
    'about.p3': 'Our approach? Listen, design, deliver. No unnecessary complications — just solutions that work and bring real results.',

    // Benefits
    'benefits.title': 'Why AI is a game changer?',
    'benefits.speed.title': 'Speed',
    'benefits.speed.desc': 'Processes that took hours now take minutes.',
    'benefits.cost.title': 'Savings',
    'benefits.cost.desc': 'Reduce operational costs by up to 60%.',
    'benefits.quality.title': 'Quality',
    'benefits.quality.desc': 'AI never makes fatigue errors — consistent, high quality.',
    'benefits.joy.title': 'Work enjoyment',
    'benefits.joy.desc': 'Your team focuses on creative tasks, not routine.',

    // Contact
    'contact.badge': 'Contact',
    'contact.title': "Let's talk about your project",
    'contact.subtitle': 'Free consultation — tell us about your needs and we\'ll propose a solution.',
    'contact.name': 'Full name',
    'contact.email': 'Email',
    'contact.message': 'Describe your project or needs',
    'contact.send': 'Send message',
    'contact.info.email': 'contact@creonlabs.com',
    'contact.info.response': 'We respond within 24h',

    // Footer
    'footer.desc': 'Intelligent AI solutions for business. Automation, applications, digital agents.',
    'footer.links': 'Links',
    'footer.rights': 'All rights reserved.',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in t) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function translate(key: keyof typeof t.pl): string {
    return t[lang][key] || t[defaultLang][key] || key;
  };
}
