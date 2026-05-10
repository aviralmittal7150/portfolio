import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="section container" id="about">
      <div className="section-header">
        <p className="section-label">// about</p>
        <h2 className="section-title">
          Who I <span className="grad">Am</span>
        </h2>
      </div>

      <motion.div
        className="glass about-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="about-text">
          I'm an aspiring software engineer with a strong foundation in C, C++ and web development, 
          driven by curiosity and a passion for building impactful solutions. My journey with AIESEC 
          helped me develop leadership, communication, and adaptability — skills that now complement 
          my technical growth and problem-solving approach.
        </p>
        <p className="about-text">
          I'm particularly interested in technology, startups, and creating solutions that solve 
          real-world problems. Currently, I'm focused on strengthening my development skills, working 
          on projects, and continuously improving myself — 1% every day.
        </p>
        <p className="about-text" style={{ marginBottom: 0 }}>
          I'm open to internships, collaborations, and opportunities where I can learn, contribute, 
          and grow. Let's connect and build something meaningful.
        </p>
      </motion.div>
    </section>
  )
}
