import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const AnimatedCounter = ({ value, duration = 2000, delay = 0, className = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0
      const end = value
      const increment = end / (duration / 16) // 60fps
      
      const counter = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(counter)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(counter)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, duration, delay])

  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: delay / 1000 }}
      className={className}
    >
      {count}
    </motion.span>
  )
}

export default AnimatedCounter