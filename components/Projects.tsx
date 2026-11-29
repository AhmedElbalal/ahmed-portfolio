'use client'
import { useLanguage } from './LanguageProvider'
import { frenchCopy } from '@/lib/frenchCopy'
import { frenchProjects } from '@/lib/frenchProjects'

import { PlayCircle, Code, ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '@/data/portfolioData'
import { Button } from './ui/Button'
import './Projects.css'

const Projects: React.FC = () => {
 const {language}=useLanguage()
 const tr=(value:string)=>language==='fr'?(frenchCopy[value]??value):value

  const featuredProjects = Array.isArray(projects) ? projects : []

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {tr("Real-World Projects")}
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {tr('From e-commerce platforms to analytics dashboards — built with modern technologies and best practices')}
        </motion.p>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="project-header">
                <div className="project-meta">
                  <div className="project-category">{tr(project.category ?? 'Project')}</div>
                  <h3>{tr(project.title ?? 'Untitled Project')}</h3>
                </div>
                <div className="project-links">
                  <a
                    href={project.liveUrl ?? '#'}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title ?? 'project'}`}
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl ?? '#'}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source code for ${project.title ?? 'project'}`}
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              <div className="project-image-container">
                <img
                  src={project.image ?? ''}
                  alt={`${project.title ?? 'Project'} screenshot`}
                  className="project-image"
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="project-overlay">
                  <Button
                    variant="primary"
                    icon={PlayCircle}
                    href={project.liveUrl ?? '#'}
                    target="_blank"
                  >
                    {tr("Live Demo")}
                  </Button>
                </div>
              </div>

              <div className="project-body">
                <p className="project-description">{language==='fr' ? frenchProjects[project.id]?.description ?? project.description : project.description}</p>

                <div className="project-case-study">
                  <div className="case-study-section">
                    <h4>🚀 {tr("Technical Challenge")}</h4>
                    <p>{language==='fr' ? frenchProjects[project.id]?.challenge ?? project.challenge : project.challenge}</p>
                  </div>
                  <div className="case-study-section">
                    <h4>💡 {tr("My Solution")}</h4>
                    <p>{language==='fr' ? frenchProjects[project.id]?.solution ?? project.solution : project.solution}</p>
                  </div>
                  <div className="case-study-section">
                    <h4>📋 {tr("What I Built")}</h4>
                    <ul className="results-list">
                      {(project.results ?? []).map((result, idx) => (
                        <li key={idx}>{language==='fr' ? frenchProjects[project.id]?.results[idx] ?? result : result}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="project-tech-stack">
                  <h4>🛠️ {tr("Technology Stack")}</h4>
                  <div className="tech-tags">
                    {(project.technologies ?? []).map((tech, idx) => (
                      <span key={idx} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-actions">
                  <Button
                    variant="primary"
                    icon={ExternalLink}
                    href={project.liveUrl ?? '#'}
                    target="_blank"
                  >
                    {tr("View Live")}
                  </Button>
                  <Button
                    variant="outline"
                    icon={Code}
                    href={project.githubUrl ?? '#'}
                    target="_blank"
                  >
                    {tr("Source Code")}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="github-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>{tr("Want to see more?")}</h3>
          <p>{tr("Check out my GitHub for additional projects, contributions, and code samples.")}</p>
          <Button
            variant="primary"
            icon={Github}
            href="https://github.com/AhmedElbalal"
            target="_blank"
          >
            {tr("Visit My GitHub")}
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
