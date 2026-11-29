'use client'

import { motion, useReducedMotion } from 'framer-motion'
import './Hero.css'

const floatingSkills = [
  { label: 'React', className: 'skill-react' },
  { label: 'TypeScript', className: 'skill-typescript' },
  { label: 'JavaScript', className: 'skill-javascript' },
  { label: 'Next.js', className: 'skill-next' },
  { label: 'Tailwind CSS', className: 'skill-tailwind' },
  { label: 'Git & GitHub', className: 'skill-git' },
  { label: 'REST APIs', className: 'skill-rest' },
  { label: 'HTML5', className: 'skill-html' },
  { label: 'CSS3', className: 'skill-css' },
]

export const Hero: React.FC = () => {
  const reducedMotion = useReducedMotion()
  return (
    <section id="home" className="hero cinematic-reference-hero" aria-label="Ahmed Elbalal, Frontend Developer">
      <h1 className="hero-visually-hidden">Ahmed Elbalal — Frontend Developer</h1>
      <div className="reference-artwork" aria-hidden="true" />
      <div className="reference-glow" aria-hidden="true" />
      <div className="reference-skills" aria-label="Frontend development skills">
        {floatingSkills.map(({ label, className }, index) => (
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
          >{label}</motion.span>
        ))}
      </div>
      <a className="reference-cta" href="#projects">Explore My Work →</a>
    </section>
  )
}
