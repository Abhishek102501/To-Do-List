import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

const getPriorityColor = (p) => ({ high: 'bg-accent-red', medium: 'bg-yellow-400', low: 'bg-accent-teal' }[p] || 'bg-gray-400')

export default function CalendarPage({ tasks }) {
  const today = new Date()
  const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() })

  const prev = () => setCurrent(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { ...c, month: c.month - 1 })
  const next = () => setCurrent(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { ...c, month: c.month + 1 })

  const firstDay = new Date(current.year, current.month, 1).getDay()
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate()

  // Map tasks to date strings
  const tasksByDate = {}
  tasks.forEach(t => {
    if (!t.dueDate) return
    const key = t.dueDate.slice(0, 10)
    if (!tasksByDate[key]) tasksByDate[key] = []
    tasksByDate[key].push(t)
  })

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const dateKey = (d) => {
    const m = String(current.month + 1).padStart(2, '0')
    const day = String(d).padStart(2, '0')
    return `${current.year}-${m}-${day}`
  }

  const isToday = (d) => d === today.getDate() && current.month === today.getMonth() && current.year === today.getFullYear()

  // Tasks without due date
  const noDue = tasks.filter(t => !t.dueDate)

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white font-syne">Calendar</h1>
          <p className="text-gray-400 mt-1">Tasks organized by due date</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={prev} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
            <ChevronLeft size={20} />
          </motion.button>
          <span className="text-white font-semibold font-syne min-w-40 text-center text-lg">
            {MONTHS[current.month]} {current.year}
          </span>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={next} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
            <ChevronRight size={20} />
          </motion.button>
          <button onClick={() => setCurrent({ year: today.getFullYear(), month: today.getMonth() })}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm transition-colors">
            Today
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-card overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-white/10">
          {DAYS.map(d => (
            <div key={d} className="p-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">{d}</div>
          ))}
        </div>

        {/* Cells */}
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const key = day ? dateKey(day) : null
            const dayTasks = key ? (tasksByDate[key] || []) : []
            const past = day && new Date(key) < new Date(today.toDateString())
            return (
              <div key={i} className={`min-h-24 p-2 border-b border-r border-white/5 transition-colors ${day ? 'hover:bg-white/5' : ''} ${!day ? 'bg-white/2' : ''}`}>
                {day && (
                  <>
                    <span className={`inline-flex w-7 h-7 items-center justify-center rounded-full text-sm font-medium mb-1 ${
                      isToday(day) ? 'bg-accent-purple text-white' : past ? 'text-gray-600' : 'text-gray-300'
                    }`}>{day}</span>
                    <div className="space-y-1">
                      {dayTasks.slice(0, 3).map(t => (
                        <div key={t.id} className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-xs ${t.status === 'done' ? 'opacity-50' : ''}`}>
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${getPriorityColor(t.priority)}`} />
                          <span className={`truncate ${t.status === 'done' ? 'line-through text-gray-500' : 'text-gray-300'}`}>{t.name}</span>
                        </div>
                      ))}
                      {dayTasks.length > 3 && (
                        <p className="text-xs text-gray-500 px-1.5">+{dayTasks.length - 3} more</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* No due date tasks */}
      {noDue.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold font-syne mb-3 flex items-center gap-2">
            <Calendar size={16} className="text-gray-400" /> Tasks without a due date ({noDue.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {noDue.map(t => (
              <span key={t.id} className={`text-xs px-3 py-1.5 rounded-full border ${
                t.status === 'done' ? 'border-accent-teal/30 text-accent-teal/60 line-through' : 'border-white/15 text-gray-300'
              }`}>{t.name}</span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
