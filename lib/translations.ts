export const translations = {
  en: {
    nav: ['Home','About','Experience','Projects','Tech Stack','Contact'],
    menu: 'Toggle menu',
    role: 'Frontend Engineer',
    subtitle: 'Building scalable, performant web applications with React, TypeScript & Node.js.',
    projects: 'Projects Showcased',
    experience: 'Years Experience',
    work: 'View My Work',
    resume: 'Download Resume',
    connect: "Let's Connect",
    language: 'Language'
  },
  fr: {
    nav: ['Accueil','À propos','Expérience','Projets','Technologies','Contact'],
    menu: 'Afficher le menu',
    role: 'Ingénieur frontend',
    subtitle: 'Je développe des applications web évolutives et performantes avec React, TypeScript et Node.js.',
    projects: 'Projets présentés',
    experience: "Années d’expérience",
    work: 'Voir mes projets',
    resume: 'Télécharger mon CV',
    connect: 'Me contacter',
    language: 'Langue'
  }
} as const
export type Language = keyof typeof translations
