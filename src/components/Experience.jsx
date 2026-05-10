import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Web Development',
    company: 'Self-Learning',
    period: 'Sept 2025 – Present',
    points: [
      'Built and tested web projects using HTML, CSS, and JavaScript',
      'Practiced problem-solving using C and C++',
      'Focused on improving coding skills and understanding core concepts',
    ],
  },
  {
    role: 'AIESEC Alumnus',
    company: 'AIESEC in India',
    period: 'Feb 2025 – Mar 2026',
    points: [
      'Contributed to marketing campaigns to improve outreach and engagement',
      'Collaborated with diverse teams to execute initiatives effectively',
      'Developed leadership, communication, and teamwork skills',
      'Worked in a fast-paced, target-driven environment',
    ],
  },
  {
    role: 'Senior Manager — Incoming Social Sector',
    company: 'AIESEC in India',
    period: 'Mar 2025 – Jul 2025',
    points: [],
  },
  {
    role: 'Junior Manager — Business Development',
    company: 'AIESEC in India',
    period: 'Feb 2025 – Mar 2025',
    points: [],
  },
  {
    role: 'NSS Volunteer',
    company: 'Graphic Era Hill University',
    period: 'Sept 2024 – Jul 2025',
    points: [],
  },
]

export default function Experience() {
  return (
    <section className="section container" id="experience">
      <div className="section-header">
        <p className="section-label">// experience</p>
        <h2 className="section-title">Professional <span className="grad">Journey</span></h2>
      </div>

      <div className="timeline">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            className="glass timeline-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            viewport={{ once: true }}
          >
            <div className="tl-header">
              <div>
                <h3 className="tl-role">{exp.role}</h3>
                <p className="tl-company">{exp.company}</p>
              </div>
              <span className="tag">{exp.period}</span>
            </div>
            {exp.points.length > 0 && (
              <ul className="tl-desc">
                {exp.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
