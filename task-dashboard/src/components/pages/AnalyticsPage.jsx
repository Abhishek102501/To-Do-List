import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, CheckCircle, Clock, AlertTriangle, BarChart3, Target } from 'lucide-react'

const Bar = ({ label, value, max, color }) => {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-gray-300">{label}</span>
        <span className="text-gray-400">{value} <span className="text-gray-600 text-xs">({pct}%)</span></span>
      </div>
      <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className={`h-full rounded-full ${color}`} />
      </div>
    </div>
  )
}

const StatCard = ({ icon: Icon, label, value, sub, color }) => (
  <motion.div whileHover={{ y: -2 }} className="glass-card p-5">
    <div className="flex items-start justify-between mb-3">
      <div className={`p-2 rounded-xl ${color} bg-opacity-20`}>
        <Icon size={20} className={color.replace('bg-', 'text-')} />
      </div>
    </div>
    <p className="text-3xl font-bold text-white font-syne">{value}</p>
    <p className="text-gray-300 font-medium mt-1">{label}</p>
    {sub && <p className="text-gray-500 text-sm mt-0.5">{sub}</p>}
  </motion.div>
)

export default function AnalyticsPage({ tasks }) {
  const total       = tasks.length
  const done        = tasks.filter(t => t.status === 'done').length
  const inProgress  = tasks.filter(t => t.status === 'in-progress').length
  const todo        = tasks.filter(t => t.status === 'todo').length
  const overdue     = tasks.filter(t => t.dueDate && t.status !== 'done' && new Date(t.dueDate) < new Date()).length
  const rate        = total > 0 ? Math.round((done / total) * 100) : 0

  const highP   = tasks.filter(t => t.priority === 'high').length
  const medP    = tasks.filter(t => t.priority === 'medium').length
  const lowP    = tasks.filter(t => t.priority === 'low').length

  // Tag frequency
  const tagCount = {}
  tasks.forEach(t => (t.tags || []).forEach(tag => { tagCount[tag] = (tagCount[tag] || 0) + 1 }))
  const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 8)

  // Weekly completion (last 7 days)
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return { label: d.toLocaleDateString('en-US', { weekday: 'short' }), date: d.toISOString().slice(0, 10) }
  })

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white font-syne">Analytics</h1>
        <p className="text-gray-400 mt-1">Track your productivity and progress</p>
      </div>

      {/* Top stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Target}       label="Completion Rate" value={`${rate}%`}      sub={`${done} of ${total} done`}     color="bg-accent-purple" />
        <StatCard icon={CheckCircle}  label="Completed"       value={done}             sub="tasks finished"                  color="bg-accent-teal" />
        <StatCard icon={Clock}        label="In Progress"     value={inProgress}       sub="currently active"               color="bg-accent-blue" />
        <StatCard icon={AlertTriangle}label="Overdue"         value={overdue}          sub="past due date"                  color="bg-accent-red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Status breakdown */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-white font-semibold font-syne flex items-center gap-2">
            <BarChart3 size={18} className="text-accent-purple" /> Task Status Breakdown
          </h3>
          <Bar label="Completed"   value={done}       max={total} color="bg-accent-teal" />
          <Bar label="In Progress" value={inProgress} max={total} color="bg-accent-blue" />
          <Bar label="To Do"       value={todo}       max={total} color="bg-gray-500" />
          <Bar label="Overdue"     value={overdue}    max={total} color="bg-accent-red" />
        </div>

        {/* Priority breakdown */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-white font-semibold font-syne flex items-center gap-2">
            <TrendingUp size={18} className="text-accent-blue" /> Priority Distribution
          </h3>
          <Bar label="High Priority"   value={highP} max={total} color="bg-accent-red" />
          <Bar label="Medium Priority" value={medP}  max={total} color="bg-yellow-400" />
          <Bar label="Low Priority"    value={lowP}  max={total} color="bg-accent-teal" />

          {/* Visual donut-like ring */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex gap-2 flex-wrap">
              {[
                { label: 'High', count: highP, color: 'bg-accent-red' },
                { label: 'Medium', count: medP, color: 'bg-yellow-400' },
                { label: 'Low', count: lowP, color: 'bg-accent-teal' },
              ].map(({ label, count, color }) => (
                <div key={label} className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span className={`w-2 h-2 rounded-full ${color}`} />
                  {label}: <span className="text-white font-medium">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly activity (tasks due this week) */}
        <div className="glass-card p-6">
          <h3 className="text-white font-semibold font-syne mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-accent-teal" /> Tasks Due This Week
          </h3>
          <div className="flex items-end gap-2 h-32">
            {last7.map(({ label, date }) => {
              const dayTasks = tasks.filter(t => t.dueDate?.slice(0, 10) === date)
              const maxH = Math.max(...last7.map(({ date: d }) => tasks.filter(t => t.dueDate?.slice(0, 10) === d).length), 1)
              const pct = dayTasks.length / maxH
              const isToday = date === new Date().toISOString().slice(0, 10)
              return (
                <div key={date} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-gray-500">{dayTasks.length || ''}</span>
                  <div className="w-full bg-white/5 rounded-t relative" style={{ height: '80px' }}>
                    <motion.div initial={{ height: 0 }} animate={{ height: `${Math.max(pct * 80, dayTasks.length > 0 ? 6 : 0)}px` }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className={`absolute bottom-0 w-full rounded-t ${isToday ? 'bg-accent-purple' : 'bg-accent-blue/50'}`} />
                  </div>
                  <span className={`text-xs ${isToday ? 'text-accent-purple font-semibold' : 'text-gray-500'}`}>{label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top Tags */}
        <div className="glass-card p-6">
          <h3 className="text-white font-semibold font-syne mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-yellow-400" /> Most Used Tags
          </h3>
          {topTags.length === 0 ? (
            <p className="text-gray-500 text-sm">No tags used yet</p>
          ) : (
            <div className="space-y-3">
              {topTags.map(([tag, count]) => (
                <div key={tag} className="flex items-center justify-between">
                  <span className="text-xs px-3 py-1 rounded-full bg-accent-purple/20 text-accent-purple border border-accent-purple/30">{tag}</span>
                  <div className="flex items-center gap-2 flex-1 mx-4">
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${(count / (topTags[0]?.[1] || 1)) * 100}%` }}
                        transition={{ duration: 0.7, delay: 0.2 }} className="h-full rounded-full bg-accent-purple/60" />
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm font-medium">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
