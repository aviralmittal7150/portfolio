import { useEffect, useRef } from 'react'

export default function DynamicBg() {
  const containerRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth) * 100
      const y = (clientY / window.innerHeight) * 100
      
      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', `${x}%`)
        containerRef.current.style.setProperty('--mouse-y', `${y}%`)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div 
      ref={containerRef}
      className="dynamic-bg"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-strong) 0%, transparent 50%), var(--bg)`,
        transition: 'background 0.3s ease-out'
      }}
    />
  )
}
