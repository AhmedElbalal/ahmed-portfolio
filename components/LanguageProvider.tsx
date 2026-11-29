'use client'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { translations, type Language } from '@/lib/translations'
const LanguageContext = createContext<{language: Language; setLanguage: (language: Language) => void}>({language:'en',setLanguage:()=>{}})
export function LanguageProvider({children}:{children:ReactNode}) {
 const [language,setLanguage]=useState<Language>('en')
 useEffect(()=>{const saved=window.localStorage.getItem('portfolio-language');if(saved==='fr'||saved==='en')setLanguage(saved)},[])
 useEffect(()=>{document.documentElement.lang=language;window.localStorage.setItem('portfolio-language',language)},[language])
 return <LanguageContext.Provider value={{language,setLanguage}}>{children}</LanguageContext.Provider>
}
export function useLanguage(){const {language,setLanguage}=useContext(LanguageContext);return {language,setLanguage,t:translations[language]}}
