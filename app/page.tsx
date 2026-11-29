// ✅ This is a SERVER component — Next.js renders the full HTML on the server
// No "use client" here intentionally

import dynamic from 'next/dynamic'
import { LanguageProvider } from '@/components/LanguageProvider'
import LazyTechSphere from '@/components/LazyTechSphere'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Footer } from '@/components/Footer'
import { Particles } from '@/components/Particles'
import { WhatsAppButton } from '@/components/WhatsAppButton'

// Lazy-load below-the-fold sections for performance
const About = dynamic(() => import('@/components/About'))
const Experience = dynamic(() => import('@/components/Experience'))
const Projects = dynamic(() => import('@/components/Projects'))
const Skills = dynamic(() => import('@/components/Skills'))
const Contact = dynamic(() => import('@/components/Contact'))

export default function Home() {
  return (
    <LanguageProvider><main className="App">
      <Particles />
      <Header />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <LazyTechSphere />
      <Skills />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main></LanguageProvider>
  )
}
