'use client'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { translations, type Language } from '@/lib/translations'
const LanguageContext = createContext<{language: Language; setLanguage: (language: Language) => void}>({language:'en',setLanguage:()=>{}})
export function LanguageProvider({children}:{children:ReactNode}) {
 const [language,setLanguage]=useState<Language>('en')
 const [hydrated,setHydrated]=useState(false)
 // Restore the persisted language after hydration; avoid changing SSR language on first render.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{const saved=window.localStorage.getItem('portfolio-language');if(saved==='fr'||saved==='en')setLanguage(saved);setHydrated(true)},[])
 useEffect(()=>{if(!hydrated)return;document.documentElement.lang=language;window.localStorage.setItem('portfolio-language',language)},[language,hydrated])
 return <LanguageContext.Provider value={{language,setLanguage}}>{children}</LanguageContext.Provider>
}
export function useLanguage(){const {language,setLanguage}=useContext(LanguageContext);return {language,setLanguage,t:translations[language]}}
