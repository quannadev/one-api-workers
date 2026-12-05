import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import vi from './locales/vi.json'
import zhCN from './locales/zh-CN.json'
import zhTW from './locales/zh-TW.json'
import en from './locales/en.json'

const STORAGE_KEY = 'lang'
const SUPPORTED_LANGUAGES = ['vi', 'zh-CN', 'zh-TW', 'en'] as const
type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number]
const DEFAULT_LANGUAGE: SupportedLanguage = 'vi'

const detectLanguage = (): SupportedLanguage => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored && SUPPORTED_LANGUAGES.includes(stored as SupportedLanguage)) {
    return stored as SupportedLanguage
  }

  return DEFAULT_LANGUAGE
}

const syncDocumentLang = (lang: string) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang
  }
}

const initialLanguage = detectLanguage()
syncDocumentLang(initialLanguage)

i18n.use(initReactI18next).init({
  resources: {
    vi: { translation: vi },
    'zh-CN': { translation: zhCN },
    'zh-TW': { translation: zhTW },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: {
    escapeValue: false,
  },
})

export const changeLanguage = (lang: SupportedLanguage) => {
  localStorage.setItem(STORAGE_KEY, lang)
  syncDocumentLang(lang)
  i18n.changeLanguage(lang)
}

export const getCurrentLanguage = (): string => {
  return i18n.language || DEFAULT_LANGUAGE
}

export const getLocaleString = (): string => {
  const lang = getCurrentLanguage()
  if (lang === 'zh-TW') return 'zh-TW'
  if (lang === 'en') return 'en-US'
  if (lang === 'zh-CN') return 'zh-CN'
  return 'vi-VN'
}

export { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE }
export type { SupportedLanguage }
export default i18n
