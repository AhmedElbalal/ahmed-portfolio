'use client'

import './Hero.css'

/** Display the original uploaded reference image unchanged. */
export const Hero: React.FC = () => (
  <section id="home" className="hero static-reference-hero" aria-label="Ahmed Elbalal portfolio introduction">
    <h1 className="hero-visually-hidden">Ahmed Elbalal — Frontend Developer</h1>
    <img
      className="static-reference-image"
      src="/images/Screenshot_2026-11-29-17-06-18-618_com.openai.chatgpt.jpg"
      alt="Original cinematic vortex reference image"
      fetchPriority="high"
    />
  </section>
)
