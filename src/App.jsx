import { motion, useScroll } from 'framer-motion'
import Particles from './components/Particles'
import DynamicBg from './components/DynamicBg'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import RobotGuide from './components/RobotGuide'
import CustomCursor from './components/CustomCursor'

function App() {
  const { scrollYProgress } = useScroll()

  return (
    <>
      <div className="noise" />
      <CustomCursor />
      <DynamicBg />
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <Particles />
      <Navbar />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </div>
      <RobotGuide />
    </>
  )
}

export default App
