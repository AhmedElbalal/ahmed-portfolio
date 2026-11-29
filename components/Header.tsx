'use client'

import { useLanguage } from './LanguageProvider'
import { Menu, X } from 'lucide-react'
import { useMobileMenu } from '@/hooks/useMobileMenu'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import './Header.css'

export const Header: React.FC = () => {
  const {language,setLanguage,t}=useLanguage()
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useMobileMenu()
  const { isScrolled } = useScrollAnimation()

  const navItems = [
    { href: '#home', label: t.nav[0] },
    { href: '#about', label: t.nav[1] },
    { href: '#experience', label: t.nav[2] },
    { href: '#projects', label: t.nav[3] },
    { href: '#skills', label: t.nav[4] },
    { href: '#contact', label: t.nav[5] },
  ]

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="nav">
          <a href="#" className="logo">
            Ahmed<span>Elbalal</span>
          </a>

          <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMobileMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div role="group" aria-label={t.language} style={{display:"flex",gap:4,marginLeft:"auto"}}><button type="button" onClick={()=>setLanguage("en")} aria-pressed={language==="en"} style={{fontWeight:language==="en"?700:400,padding:"8px"}}>EN</button><button type="button" onClick={()=>setLanguage("fr")} aria-pressed={language==="fr"} style={{fontWeight:language==="fr"?700:400,padding:"8px"}}>FR</button></div>
          <button
            className="hamburger"
            onClick={toggleMobileMenu}
            aria-label={t.menu}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>
    </header>
  )
}
