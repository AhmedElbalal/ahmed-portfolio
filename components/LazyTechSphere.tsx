'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

const TechSphere = dynamic(() => import('./InteractiveTechSphere'), {
  ssr: false,
  loading: () => <p style={{ color: '#a0a0b0', textAlign: 'center', padding: '30px' }}>Loading interactive Tech Universe…</p>,
})

export default function LazyTechSphere() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = sectionRef.current
    if (!target) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '100px 0px' })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef} style={{ minHeight: visible ? undefined : 320 }}>
      {visible ? <TechSphere /> : (
        <div className="container" style={{ padding: '70px 20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>✨ Tech Universe</h2>
          <p style={{ color: '#a0a0b0', marginTop: 12 }}>Explore my interactive technology stack below</p>
        </div>
      )}
    </div>
  )
}
