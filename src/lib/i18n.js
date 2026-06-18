// src/lib/i18n.js
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  // Использованы маленькие буквы для точного совпадения со стандартами ISO
  ru: {
    translation: {
      platform_title: "E-KNOT PLATFORM",
      sub_title: "Мониторинг Городской Инфраструктуры",
      nav_categories: "Категории",
      nav_districts: "Районы",
      nav_breaking: "Экстренно",
      search_placeholder: "ID ОТЧЕТА, СБОИ...",
    }
  },
  kz: {
    translation: {
      platform_title: "E-KNOT ПЛАТФОРМАСЫ",
      sub_title: "Қалалық Инфрақұрылым Мониторингі",
      nav_categories: "Санаттар",
      nav_districts: "Аудандар",
      nav_breaking: "Шұғыл",
      search_placeholder: "ЕСЕП ID, АҚАУЛАР...",
    }
  },
  en: {
    translation: {
      platform_title: "E-KNOT PLATFORM",
      sub_title: "Civic Infrastructure Monitoring",
      nav_categories: "Categories",
      nav_districts: "Districts",
      nav_breaking: "Breaking",
      search_placeholder: "REPORT ID, ISSUES...",
    }
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru', // Жестко задаем базовый язык при первом запуске
    fallbackLng: 'ru',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false
    }
  })

export default i18n