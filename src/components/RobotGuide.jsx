import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const messages = [
  { text: "Hey! Welcome to Aviral's portfolio. 👋", delay: 2000 },
  { text: "Scroll down to explore his skills and experience.", delay: 8000 },
  { text: "He's open to internships and collabs — say hi!", delay: 18000 },
  { text: "Fun fact: He improves 1% every single day. 🚀", delay: 30000 },
]

export default function RobotGuide() {
  const [currentMsg, setCurrentMsg] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // Show after initial delay
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), messages[0].delay)
    return () => clearTimeout(timer)
  }, [])

  // Typewriter effect
  useEffect(() => {
    if (!isVisible || dismissed) return

    const fullText = messages[currentMsg].text
    let charIndex = 0
    setDisplayText('')
    setIsTyping(true)

    const typeInterval = setInterval(() => {
      charIndex++
      setDisplayText(fullText.slice(0, charIndex))
      if (charIndex >= fullText.length) {
        clearInterval(typeInterval)
        setIsTyping(false)
      }
    }, 35)

    return () => clearInterval(typeInterval)
  }, [currentMsg, isVisible, dismissed])

  // Cycle through messages
  useEffect(() => {
    if (dismissed) return
    const timers = messages.map((msg, i) => {
      if (i === 0) return null
      return setTimeout(() => setCurrentMsg(i), msg.delay)
    })
    return () => timers.forEach(t => t && clearTimeout(t))
  }, [dismissed])

  if (dismissed) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="robot-guide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
        >
          <div className="robot-bubble">
            {displayText}
            {isTyping && <span className="typing-cursor" />}
          </div>
          <div className="robot-avatar" onClick={() => setDismissed(true)} title="Dismiss">
            🤖
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
