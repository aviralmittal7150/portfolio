import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Mail, ArrowDown, MapPin } from 'lucide-react'
import { useState } from 'react'

function LinkedinIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function InstagramIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const techBadge = ['C++', 'React', 'DSA', 'Node.js']

export default function Hero() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg'])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section className="hero container" id="hero" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="hero-layout">
        <div className="hero-content">
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {'> '}Future-Ready Engineer
          </motion.p>

          <motion.h1
            className="hero-title"
            style={{ perspective: 1000 }}
          >
            <motion.span
              style={{ display: 'inline-block', rotateX, rotateY }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Aviral <span className="grad">Mittal</span>
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Aspiring software engineer with a strong foundation in C, C++ and web development.
            Driven by curiosity and a passion for building impactful solutions.
            Tech × Business mindset — 1% better every day.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.a 
              href="#contact" 
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={18} /> Get in Touch
            </motion.a>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/aviral-mittal-5b6487308" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
              <a href="https://www.instagram.com/_aviral_mittal" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <InstagramIcon size={20} />
              </a>
              <a href="mailto:aviralmittal96@gmail.com" className="social-link" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="status-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <span className="status-dot" />
            <span>Open to opportunities</span>
            <span style={{ margin: '0 0.3rem' }}>·</span>
            <MapPin size={12} />
            <span>Sitarganj, Uttarakhand</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-photo-wrapper"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-photo-glow" />
          <div className="hero-photo-ring" />
          <img src="/photo.png" alt="Aviral Mittal" className="hero-photo" />
          
          {/* Floating tech badges */}
          {techBadge.map((tech, i) => (
            <motion.div
              key={tech}
              className="tag"
              style={{
                position: 'absolute',
                top: i % 2 === 0 ? '-20px' : 'auto',
                bottom: i % 2 !== 0 ? '-20px' : 'auto',
                left: i < 2 ? '-40px' : 'auto',
                right: i >= 2 ? '-40px' : 'auto',
                zIndex: 10,
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-hover)'
              }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5
              }}
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      >
        <ArrowDown size={18} style={{ color: 'var(--text-3)' }} />
      </motion.div>
    </section>
  )
}
