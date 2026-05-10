import { motion } from 'framer-motion'
import { Mail, ArrowUpRight } from 'lucide-react'

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section className="section container contact-section" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="section-label">// contact</p>
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>
          Let's <span className="grad">Connect</span>
        </h2>
        <p style={{ color: 'var(--text-2)', maxWidth: '480px', margin: '0 auto 2.5rem', fontSize: '1.05rem' }}>
          Open to internships, collaborations, and opportunities where I can learn, contribute, and grow.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="mailto:aviralmittal96@gmail.com" className="glass contact-email">
            <Mail size={18} /> aviralmittal96@gmail.com <ArrowUpRight size={14} />
          </a>
          <a href="https://www.instagram.com/_aviral_mittal" target="_blank" rel="noopener noreferrer" className="glass contact-email">
            <InstagramIcon size={18} /> @_aviral_mittal <ArrowUpRight size={14} />
          </a>
        </div>

        <p className="footer-note">© 2026 Aviral Mittal · Crafted with purpose.</p>
      </motion.div>
    </section>
  )
}
