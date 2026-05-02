import React from 'react'
import { motion } from 'framer-motion'

const AnimatedProgressBar = ({ percentage, color, delay = 0 }) => {
  return (
    <div className="progress-bar">
      <motion.div
        className={`progress-fill ${color}`}
        initial={{ width: '0%' }}
        animate={{ width: `${percentage}%` }}
        transition={{
          duration: 1.5,
          ease: [0.4, 0, 0.2, 1],
          delay
        }}
      />
    </div>
  )
}

export default AnimatedProgressBar