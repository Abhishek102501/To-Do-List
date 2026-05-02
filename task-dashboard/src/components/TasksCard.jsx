import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ListFilter } from 'lucide-react'
import TaskCard from './TaskCard'

const TasksCard = ({ tasks, onToggleStatus, onToggleComplete, onAddTask }) => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'todo', label: 'To Do' },
    { id: 'in-progress', label: 'Active' },
    { id: 'done', label: 'Done' },
  ]

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'in-progress') return task.status === 'in-progress'
    return task.status === activeFilter
  })

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListFilter className="text-accent-purple" size={20} />
          <h2 className="text-xl font-bold text-white font-syne tracking-tight">Recent Tasks</h2>
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center gap-2 text-sm font-medium text-accent-purple hover:text-accent-purple/80 transition-colors"
        >
          <Plus size={16} /> Add Task
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 p-1 rounded-xl bg-white/5 border border-white/5 self-start">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeFilter === filter.id
                ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/20'
                : 'text-gray-500 hover:text-white'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleStatus={onToggleStatus}
                onToggleComplete={onToggleComplete}
                onDelete={() => {
                  if (window.confirm('Are you sure you want to delete this task?')) {
                    // We need to pass the actual delete function here
                    // Assuming App.jsx passes it as onDeleteTask
                    onDeleteTask && onDeleteTask(task.id);
                  }
                }}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center rounded-2xl border border-dashed border-white/10"
            >
              <p className="text-gray-500 text-sm">No tasks found for this filter</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default TasksCard
