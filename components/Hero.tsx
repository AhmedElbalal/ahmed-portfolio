'use client'

import './Hero.css'

/** Static, unaltered reference artwork. No animation or extra overlays. */
export const Hero: React.FC = () => (
  <section id="home" className="hero static-reference-hero" aria-label="Ahmed Elbalal portfolio introduction">
    <h1 className="hero-visually-hidden">Ahmed Elbalal — Frontend Developer</h1>
    <img
      className="static-reference-image"
      src="/images/file_00000000084081f6acf29826e7e1f631.png"
      alt="Ahmed Elbalal falling through a luminous technology universe, with Explore My Work and skill icons"
      fetchPriority="high"
    />
  </section>
)
