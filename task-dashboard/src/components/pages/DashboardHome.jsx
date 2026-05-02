import React from 'react'
import { motion } from 'framer-motion'
import MetricCards from '../MetricCards'
import CompletionRateCard from '../CompletionRateCard'
import TasksCard from '../TasksCard'
import QuickInsightsCard from '../QuickInsightsCard'
import ActivityFeedCard from '../ActivityFeedCard'

const DashboardHome = ({ tasks, activities, onToggleStatus, onToggleComplete, onAddTask, onDeleteTask }) => {
  // Calculate metrics
  const totalTasks = tasks.length
  const completedTasks = tasks.filter(task => task.status === 'done').length
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length
  const overdueTasks = tasks.filter(task => task.overdue).length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const metrics = {
    total: totalTasks,
    completed: completedTasks,
    inProgress: inProgressTasks,
    overdue: overdueTasks,
    completionRate
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-white font-syne tracking-tight">Overview</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening with your projects.</p>
      </div>

      {/* Metrics Section */}
      <MetricCards metrics={metrics} />

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Tasks Overview */}
        <div className="lg:col-span-8 space-y-8">
          <TasksCard 
            tasks={tasks.slice(0, 5)} // Show only recent 5 in dashboard
            onToggleStatus={onToggleStatus}
            onToggleComplete={onToggleComplete}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
          <QuickInsightsCard tasks={tasks} />
        </div>

        {/* Right Column: Stats & Activity */}
        <div className="lg:col-span-4 space-y-8">
          <CompletionRateCard 
            tasks={tasks}
            completionRate={completionRate}
          />
          <ActivityFeedCard activities={activities} />
        </div>
      </div>
    </motion.div>
  )
}

export default DashboardHome
