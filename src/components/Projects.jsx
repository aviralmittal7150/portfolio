import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

const projects = [
  {
    title: 'Patient Appointment System',
    description: 'A full-stack healthcare platform with real-time scheduling and insurance verification.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    link: '#',
    github: '#'
  },
  {
    title: 'Animated 3D Brick Design',
    description: 'An interactive 3D visualization project showcasing material science with Three.js.',
    tags: ['Three.js', 'Framer Motion', 'React'],
    link: '#',
    github: '#'
  }
]

export default function Projects() {
  return (
    <section className="section container" id="projects">
      <div className="section-header">
        <p className="section-label">// projects</p>
        <h2 className="section-title">Featured <span className="grad">Work</span></h2>
      </div>

      <div className="grid-2">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="glass project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
          >
            <div className="project-content">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-2)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{project.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                {project.tags.map(tag => (
                  <span key={tag} className="tag" style={{ fontSize: '0.7rem' }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={project.github} className="social-link" target="_blank" rel="noopener noreferrer"><GithubIcon size={18} /></a>
                <a href={project.link} className="social-link" target="_blank" rel="noopener noreferrer"><ExternalLink size={18} /></a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
