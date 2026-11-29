'use client'
import { useLanguage } from './LanguageProvider'
import { frenchCopy } from '@/lib/frenchCopy'

import { motion } from 'framer-motion'
import { skills } from '@/data/portfolioData'
import './Skills.css'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.3, staggerChildren: 0.1 },
  },
}

const categoryVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
}

const skillVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
}

const Skills: React.FC = () => {
 const {language}=useLanguage()
 const tr=(value:string)=>language==='fr'?(frenchCopy[value]??value):value


  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {tr('Technical Expertise')}
        </motion.h2>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((category) => (
            <motion.div
              key={tr(category.category)}
              className="skill-category"
              variants={categoryVariants}
            >
              <h3>{category.category}</h3>
              {category.items.map((skill) => (
                <motion.div key={tr(skill.name)} className="skill-level" variants={skillVariants}>
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
