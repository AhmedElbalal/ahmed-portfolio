'use client'

import './Hero.css'
import { useLanguage } from './LanguageProvider'
import Image from 'next/image'

const artwork = '/images/file_00000000759481f6961083a940c502d8.png'

export const Hero = () => {
 const {t,language}=useLanguage()
 return (
  <section id="home" className="hero hero-recruiter" aria-labelledby="hero-heading">
    <div className="hero-recruiter-art" role="img" aria-label="Ahmed Elbalal floating in a glowing purple technology universe with skill logos">
      <Image src={artwork} alt="" width={1774} height={887} priority quality={75} sizes="(max-width: 900px) 100vw, 100vw" />
    </div>
    <div className="hero-recruiter-shade" aria-hidden="true" />
    <div className="container hero-recruiter-container">
      <div className="hero-recruiter-copy">
        <h1 id="hero-heading">{language==="en"?<>Frontend <span>Engineer</span></>:<>Ingénieur <span>frontend</span></>}</h1>
        <p className="hero-recruiter-subtitle">{t.subtitle}</p>
        <div className="hero-recruiter-stats" aria-label="Portfolio highlights">
          <div><strong>5</strong><span>{t.projects}</span></div>
          <div><strong>2+</strong><span>{t.experience}</span></div>
        </div>
        <div className="hero-recruiter-actions">
          <a className="hero-recruiter-primary" href="#projects">{t.work} <span aria-hidden="true">↗</span></a>
          <a className="hero-recruiter-secondary" href="https://drive.google.com/file/d/1hH-8mcSikhdcuZftN347T6YlyJg75Lti/view?usp=drive_link" target="_blank" rel="noopener noreferrer">{t.resume} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-recruiter-links">
          <a href="https://github.com/AhmedElbalal" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="#contact">{t.connect} ↗</a>
        </div>
      </div>
    </div>
  </section>
 )
}
