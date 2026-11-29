'use client'

import './Hero.css'

/** Show the exact uploaded reference artwork as a static hero image. */
export const Hero: React.FC = () => (
  <section id="home" className="hero static-reference-hero" aria-label="Ahmed Elbalal portfolio introduction">
    <h1 className="hero-visually-hidden">Ahmed Elbalal — Frontend Developer</h1>
    <img
      className="static-reference-image"
      src="/images/file_00000000759481f6961083a940c502d8.png"
      alt="Ahmed Elbalal in a luminous purple technology vortex with skill logos"
      fetchPriority="high"
    />
  </section>
)
