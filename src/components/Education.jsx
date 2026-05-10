import { motion } from 'framer-motion'
import { GraduationCap, School } from 'lucide-react'

const education = [
  { school: 'Graphic Era Hill University', degree: 'Bachelor of Technology — BTech', field: 'Computer Science', icon: GraduationCap },
  { school: 'SRM International School', degree: 'Higher Secondary', field: '', icon: School },
]

export default function Education() {
  return (
    <section className="section container" id="education">
      <div className="section-header">
        <p className="section-label">// education</p>
        <h2 className="section-title">Academic <span className="grad">Background</span></h2>
      </div>
      <div className="edu-grid">
        {education.map((edu, i) => {
          const Icon = edu.icon
          return (
            <motion.div key={i} className="glass edu-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="skill-icon" style={{ margin: '0 0 1rem 0' }}><Icon size={22} /></div>
              <h3 className="edu-school">{edu.school}</h3>
              <p className="edu-degree">{edu.degree}</p>
              {edu.field && <p className="edu-field">{edu.field}</p>}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
