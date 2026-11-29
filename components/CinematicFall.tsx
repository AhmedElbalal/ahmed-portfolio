'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import './CinematicFall.css'

const skills = ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Git & GitHub', 'REST APIs', 'HTML5', 'CSS3']

export function CinematicFall() {
  const reduceMotion = useReducedMotion()
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div className="cinematic-scene" aria-label="Animated technology universe featuring frontend development skills">
      <div className="cinematic-vortex" aria-hidden="true" />
      <div className="cinematic-light" aria-hidden="true" />
      <div className="cinematic-orbits" aria-hidden="true" />
      <motion.div
        className="cinematic-person"
        initial={reduceMotion ? false : { x: 90, y: -65, rotate: -14, scale: 1.15, opacity: 0 }}
        animate={reduceMotion ? {} : { x: [90, 0, -12, 0], y: [-65, 0, 12, 0], rotate: [-14, 7, -4, 7], scale: [1.15, 1, .93, 1], opacity: 1 }}
        transition={{ duration: 6, ease: 'easeInOut', repeat: reduceMotion ? 0 : Infinity }}
        aria-hidden="true"
      >
        <img
          src="/images/file_00000000084081f6acf29826e7e1f631.png"
          alt=""
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(false)}
          className={imageLoaded ? 'cinematic-portrait' : 'cinematic-portrait cinematic-portrait-hidden'}
        />
        {!imageLoaded && <span className="cinematic-placeholder">✦</span>}
      </motion.div>
      {skills.map((skill, index) => (
        <motion.span
          className={`cinematic-skill cinematic-skill-${index + 1}`}
          key={skill}
          initial={reduceMotion ? false : { opacity: 0, scale: .6 }}
          animate={reduceMotion ? {} : { opacity: [0, 1, 1, 0], scale: [.6, 1, 1.08, .8], y: [25, 0, -12, -35] }}
          transition={{ duration: 6, delay: index * .13, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
        >{skill}</motion.span>
      ))}
    </div>
  )
}
