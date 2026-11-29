'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'

const TechSphere = dynamic(() => import('./InteractiveTechSphere'), {
  ssr: false,
  loading: () => <p role="status" style={{ textAlign: 'center', padding: 30 }}>Loading interactive Tech Universe…</p>,
})

export default function LazyTechSphere() {
  const [active, setActive] = useState(false)
  return (
    <section aria-label="Tech Universe" style={{ minHeight: 390, padding: '60px 20px', background: '#070710' }}>
      {active ? <TechSphere /> : (
        <div className="container" style={{ minHeight: 270, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 16 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>✨ Tech Universe</h2>
          <p style={{ color: '#aab3c6' }}>Explore 15 technologies in an interactive 3D universe.</p>
          <button type="button" onClick={() => setActive(true)} style={{ cursor: 'pointer', border: '1px solid #2ac2ff', borderRadius: 30, padding: '12px 24px', color: '#fff', background: '#10233e', fontWeight: 700, minHeight: 48 }}>
            Launch 3D Tech Universe
          </button>
        </div>
      )}
    </section>
  )
}
