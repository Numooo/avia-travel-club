export type Locale = "en" | "ru" | "ky"

export const translations = {
  en: {
    // Navigation
    "nav.flights": "Flights",
    "nav.hotels": "Hotels",
    "nav.tours": "Tours & Holidays",
    "nav.cargo": "Cargo & Logistics",
    "nav.login": "Login",
    "nav.signup": "Sign Up",
    
    // Homepage
    "home.hero.title": "Your Gateway to",
    "home.hero.travel": "Travel",
    "home.hero.logistics": "Logistics",
    "home.hero.subtitle": "Book flights, explore tours, and ship cargo worldwide. One platform for all your travel and logistics needs.",
    "home.search.flights": "Flights",
    "home.search.hotels": "Hotels",
    "home.search.tours": "Tours",
    "home.search.cargo": "Cargo",
    
    // Cargo
    "cargo.promo.title": "Special Cargo Rates",
    "cargo.promo.russia": "Russia & CIS",
    "cargo.promo.europe": "Europe",
    "cargo.promo.americas": "Americas",
    "cargo.promo.from": "from",
    
    // Common
    "common.search": "Search",
    "common.book": "Book Now",
    "common.track": "Track",
    "common.viewAll": "View All",
    "common.learnMore": "Learn More",
  },
  ru: {
    // Navigation
    "nav.flights": "Авиабилеты",
    "nav.hotels": "Отели",
    "nav.tours": "Туры и отдых",
    "nav.cargo": "Грузоперевозки",
    "nav.login": "Вход",
    "nav.signup": "Регистрация",
    
    // Homepage
    "home.hero.title": "Ваш путь к",
    "home.hero.travel": "путешествиям",
    "home.hero.logistics": "логистике",
    "home.hero.subtitle": "Бронируйте авиабилеты, исследуйте туры и отправляйте грузы по всему миру. Одна платформа для всех ваших потребностей.",
    "home.search.flights": "Авиабилеты",
    "home.search.hotels": "Отели",
    "home.search.tours": "Туры",
    "home.search.cargo": "Груз",
    
    // Cargo
    "cargo.promo.title": "Специальные тарифы на грузы",
    "cargo.promo.russia": "Россия и СНГ",
    "cargo.promo.europe": "Европа",
    "cargo.promo.americas": "Америка",
    "cargo.promo.from": "от",
    
    // Common
    "common.search": "Поиск",
    "common.book": "Забронировать",
    "common.track": "Отследить",
    "common.viewAll": "Смотреть все",
    "common.learnMore": "Подробнее",
  },
  ky: {
    // Navigation
    "nav.flights": "Учактар",
    "nav.hotels": "Мейманканалар",
    "nav.tours": "Турлар жана эс алуу",
    "nav.cargo": "Жүк ташуу",
    "nav.login": "Кирүү",
    "nav.signup": "Катталуу",
    
    // Homepage
    "home.hero.title": "Сиздин жолуңуз",
    "home.hero.travel": "саякатка",
    "home.hero.logistics": "логистикага",
    "home.hero.subtitle": "Авиабилеттерди брондоо, турларды издөө жана жүктөрдү дүйнө жүзү боюнча жөнөтүү. Бардык муктаждыктарыңыз үчүн бир платформа.",
    "home.search.flights": "Учактар",
    "home.search.hotels": "Мейманкана",
    "home.search.tours": "Турлар",
    "home.search.cargo": "Жүк",
    
    // Cargo
    "cargo.promo.title": "Жүк үчүн атайын тарифтер",
    "cargo.promo.russia": "Россия жана КМШ",
    "cargo.promo.europe": "Европа",
    "cargo.promo.americas": "Америка",
    "cargo.promo.from": "баштап",
    
    // Common
    "common.search": "Издөө",
    "common.book": "Брондоо",
    "common.track": "Көзөмөлдөө",
    "common.viewAll": "Баарын көрүү",
    "common.learnMore": "Кененирээк",
  },
}

export type TranslationKey = keyof typeof translations.en

export function getTranslation(locale: Locale, key: TranslationKey): string {
  return translations[locale][key] || translations.en[key] || key
}
