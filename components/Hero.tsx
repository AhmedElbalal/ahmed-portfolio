'use client'

import { motion, useReducedMotion } from 'framer-motion'
import './Hero.css'

const floatingSkills = [
  { label: 'React', className: 'skill-react', icon: 'react/react-original.svg' },
  { label: 'TypeScript', className: 'skill-typescript', icon: 'typescript/typescript-original.svg' },
  { label: 'JavaScript', className: 'skill-javascript', icon: 'javascript/javascript-original.svg' },
  { label: 'Next.js', className: 'skill-next', icon: 'nextjs/nextjs-original.svg' },
  { label: 'Tailwind CSS', className: 'skill-tailwind', icon: 'tailwindcss/tailwindcss-original.svg' },
  { label: 'Git & GitHub', className: 'skill-git', icon: 'github/github-original.svg' },
  { label: 'REST APIs', className: 'skill-rest', icon: 'nodejs/nodejs-original.svg' },
  { label: 'HTML5', className: 'skill-html', icon: 'html5/html5-original.svg' },
  { label: 'CSS3', className: 'skill-css', icon: 'css3/css3-original.svg' },
]

export const Hero: React.FC = () => {
  const reducedMotion = useReducedMotion()
  return (
    <section id="home" className="hero cinematic-reference-hero" aria-label="Ahmed Elbalal, Frontend Developer">
      <h1 className="hero-visually-hidden">Ahmed Elbalal — Frontend Developer</h1>
      <div className="reference-vortex" aria-hidden="true" />
      <div className="reference-artwork" aria-hidden="true" />
      <div className="reference-glow" aria-hidden="true" />
      <div className="reference-skills" aria-label="Frontend development skills">
        {floatingSkills.map(({ label, className, icon }, index) => (
          <motion.span
            key={label}
            className={`reference-skill ${className}`}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={reducedMotion ? { opacity: 1 } : {
              opacity: [0.65, 1, 0.75, 1],
              y: [0, -12 - index % 3 * 3, 5, 0],
              rotate: [0, index % 2 ? 4 : -4, 0],
              scale: [0.96, 1.06, 1],
            }}
            transition={{ duration: 5 + index % 3, delay: index * 0.15, repeat: reducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          ><img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`} alt="" loading="lazy" />{label}</motion.span>
        ))}
      </div>
      <a className="reference-cta" href="#projects">Explore My Work →</a>
    </section>
  )
}
