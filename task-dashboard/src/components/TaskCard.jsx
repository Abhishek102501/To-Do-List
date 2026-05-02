import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Trash2, CheckCircle2, Circle, Clock, Tag as TagIcon } from 'lucide-react'

const priorityStyles = {
  high: 'text-accent-red border-accent-red/20 bg-accent-red/10',
  medium: 'text-accent-yellow border-accent-yellow/20 bg-accent-yellow/10',
  low: 'text-accent-teal border-accent-teal/20 bg-accent-teal/10'
}

const TaskCard = ({ task, onToggleStatus, onToggleComplete, onDelete }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-5 transition-all hover:bg-white/[0.08] hover:border-white/10 ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Completion Toggle */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`mt-1 transition-colors ${
            task.completed ? 'text-accent-purple' : 'text-gray-500 hover:text-white'
          }`}
        >
          {task.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className={`text-base font-semibold truncate ${
              task.completed ? 'text-gray-500 line-through' : 'text-white'
            }`}>
              {task.name}
            </h3>
            
            {/* Priority Badge */}
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${priorityStyles[task.priority] || priorityStyles.medium}`}>
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p className="mt-1 text-sm text-gray-500 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Footer Info */}
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {task.dueDate && (
              <div className={`flex items-center gap-1.5 text-xs ${task.overdue ? 'text-accent-red' : 'text-gray-400'}`}>
                <Calendar size={14} />
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                {task.overdue && <span className="ml-1 font-bold">(Overdue)</span>}
              </div>
            )}
            
            {task.tags && task.tags.length > 0 && (
              <div className="flex items-center gap-2">
                <TagIcon size={14} className="text-gray-500" />
                <div className="flex flex-wrap gap-1.5">
                  {task.tags.map(tag => (
                    <span key={tag} className="text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="p-2 text-gray-500 hover:text-accent-red hover:bg-accent-red/10 rounded-xl transition-all sm:opacity-40 group-hover:opacity-100"
          title="Delete Task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </motion.div>
  )
}

export default TaskCard
