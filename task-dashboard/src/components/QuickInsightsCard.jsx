import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, TrendingUp, Folder } from 'lucide-react'
import AnimatedProgressBar from './AnimatedProgressBar'

const QuickInsightsCard = ({ tasks }) => {
  // Calculate insights
  const today = new Date().toDateString()
  const todayTasks = tasks.filter(task => 
    task.createdAt && new Date(task.createdAt).toDateString() === today
  ).length

  const thisWeekStart = new Date()
  thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay())
  const thisWeekTasks = tasks.filter(task => 
    task.createdAt && new Date(task.createdAt) >= thisWeekStart
  ).length

  const completedTasks = tasks.filter(task => task.status === 'done').length
  const totalTasks = tasks.length
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0
  
  let productivity = 'Low'
  if (completionRate >= 80) productivity = 'High'
  else if (completionRate >= 50) productivity = 'Medium'

  const categories = 3 // Mock data

  // Priority breakdown
  const highPriority = tasks.filter(task => task.priority === 'high').length
  const mediumPriority = tasks.filter(task => task.priority === 'medium').length
  const lowPriority = tasks.filter(task => task.priority === 'low').length

  const priorityBars = [
    {
      label: 'High Priority',
      count: highPriority,
      percentage: totalTasks > 0 ? (highPriority / totalTasks) * 100 : 0,
      color: 'bg-accent-red'
    },
    {
      label: 'Medium Priority',
      count: mediumPriority,
      percentage: totalTasks > 0 ? (mediumPriority / totalTasks) * 100 : 0,
      color: 'bg-yellow-500'
    },
    {
      label: 'Low Priority',
      count: lowPriority,
      percentage: totalTasks > 0 ? (lowPriority / totalTasks) * 100 : 0,
      color: 'bg-accent-teal'
    }
  ]

  const insights = [
    {
      title: "Today's Tasks",
      value: todayTasks,
      icon: Calendar,
      color: 'text-accent-blue'
    },
    {
      title: 'This Week',
      value: thisWeekTasks,
      icon: Clock,
      color: 'text-accent-purple'
    },
    {
      title: 'Productivity',
      value: productivity,
      icon: TrendingUp,
      color: 'text-accent-teal'
    },
    {
      title: 'Categories',
      value: categories,
      icon: Folder,
      color: 'text-yellow-500'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="glass-card glass-card-hover p-6"
    >
      {/* Header */}
      <h3 className="text-xl font-semibold text-white mb-6 font-syne">Quick Insights</h3>

      {/* Insights Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {insights.map((insight, index) => {
          const Icon = insight.icon
          return (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              className="insight-tile"
            >
              <Icon className={`${insight.color} mb-2 mx-auto`} size={24} />
              <div className="text-2xl font-bold text-white font-syne mb-1">
                {insight.value}
              </div>
              <div className="text-gray-400 text-sm">{insight.title}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Priority Breakdown */}
      <div>
        <h4 className="text-lg font-medium text-white mb-4 font-syne">Priority Breakdown</h4>
        <div className="space-y-3">
          {priorityBars.map((bar, index) => (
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
      </div>
    </motion.div>
  )
}

export default QuickInsightsCard