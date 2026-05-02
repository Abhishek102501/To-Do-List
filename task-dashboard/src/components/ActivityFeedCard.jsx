import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, Plus, CheckCircle, RotateCcw, Clock } from 'lucide-react'

const ActivityFeedCard = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'add':
        return Plus
      case 'complete':
        return CheckCircle
      case 'reopen':
        return RotateCcw
      case 'status':
        return Clock
      default:
        return Activity
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case 'add':
        return 'bg-accent-blue'
      case 'complete':
        return 'bg-accent-teal'
      case 'reopen':
        return 'bg-yellow-500'
      case 'status':
        return 'bg-accent-purple'
      default:
        return 'bg-gray-500'
    }
  }

  const getRelativeTime = (timestamp) => {
    const now = new Date()
    const diff = now - new Date(timestamp)
    const minutes = Math.floor(diff / 60000)
    
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.7 }}
      className="glass-card glass-card-hover p-6"
    >
      {/* Header */}
      <div className="flex items-center space-x-2 mb-6">
        <Activity className="text-accent-purple" size={20} />
        <h3 className="text-xl font-semibold text-white font-syne">Recent Activity</h3>
      </div>

      {/* Activity Feed */}
      <div className="space-y-4">
        <AnimatePresence>
          {activities.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <Activity className="text-gray-600 mx-auto mb-3" size={32} />
              <p className="text-gray-400">No recent activity</p>
              <p className="text-gray-500 text-sm">Start managing tasks to see activity here</p>
            </motion.div>
          ) : (
            activities.map((activity, index) => {
              const Icon = getActivityIcon(activity.type)
              const colorClass = getActivityColor(activity.type)
              
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {/* Activity Dot */}
                  <div className={`activity-dot ${colorClass} flex items-center justify-center`}>
                    <Icon size={8} className="text-white" />
                  </div>

                  {/* Activity Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {activity.message}
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                      {getRelativeTime(activity.timestamp)}
                    </p>
                  </div>
                </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>

      {/* View All Link */}
      {activities.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 pt-4 border-t border-white/10"
        >
          <button className="text-accent-purple hover:text-accent-purple/80 text-sm font-medium transition-colors">
            View all activity →
          </button>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ActivityFeedCard