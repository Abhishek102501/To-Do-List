import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import AnimatedProgressRing from './AnimatedProgressRing'
import AnimatedProgressBar from './AnimatedProgressBar'

const CompletionRateCard = ({ tasks, completionRate }) => {
  const todoTasks = tasks.filter(task => task.status === 'todo').length
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length
  const doneTasks = tasks.filter(task => task.status === 'done').length
  const totalTasks = tasks.length

  const progressBars = [
    {
      label: 'To Do',
      count: todoTasks,
      percentage: totalTasks > 0 ? (todoTasks / totalTasks) * 100 : 0,
      color: 'bg-gray-500'
    },
    {
      label: 'In Progress',
      count: inProgressTasks,
      percentage: totalTasks > 0 ? (inProgressTasks / totalTasks) * 100 : 0,
      color: 'bg-accent-blue'
    },
    {
      label: 'Done',
      count: doneTasks,
      percentage: totalTasks > 0 ? (doneTasks / totalTasks) * 100 : 0,
      color: 'bg-accent-teal'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glass-card glass-card-hover p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white font-syne">Completion Rate</h3>
        <TrendingUp className="text-accent-teal" size={20} />
      </div>

      {/* Progress Ring */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative mb-4">
          <AnimatedProgressRing 
            percentage={completionRate}
            size={120}
            strokeWidth={8}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="text-2xl font-bold text-white font-syne"
            >
              {completionRate}%
            </motion.span>
            <span className="text-gray-400 text-sm">complete</span>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="space-y-4">
        {progressBars.map((bar, index) => (
          <motion.div
            key={bar.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">{bar.label}</span>
              <span className="text-gray-400">{bar.count}</span>
            </div>
            <AnimatedProgressBar
              percentage={bar.percentage}
              color={bar.color}
              delay={1.4 + index * 0.1}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default CompletionRateCard