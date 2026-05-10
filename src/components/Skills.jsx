import { motion } from 'framer-motion'
import { Terminal, Database, Code, Layout, GitBranch, Users, MessageSquare, Zap } from 'lucide-react'

const technicalSkills = [
  { name: 'C', icon: Terminal, cat: 'Language' },
  { name: 'C++', icon: Terminal, cat: 'Language' },
  { name: 'DSA', icon: Database, cat: 'Concepts' },
  { name: 'HTML', icon: Layout, cat: 'Web' },
  { name: 'CSS', icon: Code, cat: 'Web' },
  { name: 'JavaScript', icon: Zap, cat: 'Web' },
  { name: 'Git & GitHub', icon: GitBranch, cat: 'Tools' },
]

const softSkills = [
  { name: 'Communication', icon: MessageSquare, cat: 'Core' },
  { name: 'Leadership', icon: Users, cat: 'Core' },
  { name: 'Teamwork', icon: Users, cat: 'Core' },
]

function Card({ skill, index }) {
  const Icon = skill.icon
  return (
    <motion.div
      className="glass skill-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <div className="skill-icon"><Icon size={22} /></div>
      <p className="skill-name">{skill.name}</p>
      <p className="skill-cat">{skill.cat}</p>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section className="section container" id="skills">
      <div className="section-header">
        <p className="section-label">// skills</p>
        <h2 className="section-title">Technical <span className="grad">Arsenal</span></h2>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-3)', marginBottom: '1.2rem', fontWeight: 500 }}>
        Technical Skills
      </p>
      <div className="skills-grid" style={{ marginBottom: '3rem' }}>
        {technicalSkills.map((s, i) => <Card key={s.name} skill={s} index={i} />)}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-3)', marginBottom: '1.2rem', fontWeight: 500 }}>
        Soft Skills
      </p>
      <div className="skills-grid">
        {softSkills.map((s, i) => <Card key={s.name} skill={s} index={i} />)}
      </div>
    </section>
  )
}
