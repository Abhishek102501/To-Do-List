import React from 'react'
import { motion } from 'framer-motion'
import { CheckSquare, Clock, AlertTriangle, Target } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

const MetricCards = ({ metrics }) => {
  const cards = [
    {
      title: 'Total Tasks',
      value: metrics.total,
      change: '+12%',
      changeType: 'positive',
      icon: Target,
      color: 'accent-purple',
      borderColor: 'border-accent-purple'
    },
    {
      title: 'Completed',
      value: metrics.completed,
      change: '+8%',
      changeType: 'positive',
      icon: CheckSquare,
      color: 'accent-teal',
      borderColor: 'border-accent-teal'
    },
    {
      title: 'In Progress',
      value: metrics.inProgress,
      change: '+3%',
      changeType: 'positive',
      icon: Clock,
      color: 'accent-blue',
      borderColor: 'border-accent-blue'
    },
    {
      title: 'Overdue',
      value: metrics.overdue,
      change: '-2%',
      changeType: 'negative',
      icon: AlertTriangle,
      color: 'accent-red',
      borderColor: 'border-accent-red'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon
        
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ 
              y: -5, 
              transition: { duration: 0.2 }
            }}
            className={`metric-card border-b-4 ${card.borderColor}`}
          >
            {/* Background Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br from-${card.color}/10 to-transparent rounded-2xl`}></div>
            
            {/* Content */}
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${card.color}/20`}>
                  <Icon className={`text-${card.color}`} size={24} />
                </div>
                
                {/* Change Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    card.changeType === 'positive' 
                      ? 'bg-accent-teal/20 text-accent-teal' 
                      : 'bg-accent-red/20 text-accent-red'
                  }`}
                >
                  {card.change}
                </motion.div>
              </div>
              
              {/* Value */}
              <div className="mb-2">
                <AnimatedCounter 
                  value={card.value} 
                  delay={0.3 + index * 0.1}
                  className="text-3xl font-bold text-white font-syne"
                />
              </div>
              
              {/* Title */}
              <p className="text-gray-400 text-sm font-medium">{card.title}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default MetricCards