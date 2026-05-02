import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Filter, ArrowUpDown, LayoutGrid, List } from 'lucide-react'
import TaskCard from '../TaskCard'

const TasksPage = ({ tasks, onToggleStatus, onToggleComplete, onAddTask, onDeleteTask }) => {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'newest') return b.id - a.id
    if (sortBy === 'oldest') return a.id - b.id
    if (sortBy === 'priority') {
      const pOrder = { high: 0, medium: 1, low: 2 }
      return pOrder[a.priority] - pOrder[b.priority]
    }
    return 0
  })

  return (
    <div className="space-y-8">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white font-syne">My Tasks</h1>
          <p className="text-gray-500 mt-1">Manage and track all your ongoing projects</p>
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent-purple text-white font-semibold shadow-lg shadow-accent-purple/20 hover:bg-accent-purple/90 transition-all"
        >
          <Plus size={20} />
          <span>New Task</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 p-2 rounded-2xl bg-white/5 border border-white/5">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 bg-transparent border-none pl-10 pr-4 text-sm text-white focus:ring-0 placeholder-gray-600"
          />
        </div>

        <div className="h-px lg:h-8 lg:w-px bg-white/10" />

        <div className="flex flex-wrap items-center gap-2 p-2">
          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm text-gray-400 border-none focus:ring-0 cursor-pointer hover:text-white transition-colors [color-scheme:dark]"
          >
            <option value="all">All Status</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Completed</option>
          </select>

          {/* Priority Filter */}
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="text-sm text-gray-400 border-none focus:ring-0 cursor-pointer hover:text-white transition-colors [color-scheme:dark]"
          >
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <div className="w-px h-6 bg-white/10 mx-2 hidden sm:block" />

          {/* Sort */}
          <div className="flex items-center gap-2">
            <ArrowUpDown size={14} className="text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm text-gray-400 border-none focus:ring-0 cursor-pointer hover:text-white transition-colors [color-scheme:dark]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priority">By Priority</option>
            </select>
          </div>

          <div className="w-px h-6 bg-white/10 mx-2 hidden sm:block" />

          {/* View Mode Toggle */}
          <div className="flex items-center bg-black/20 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <motion.div
        layout
        className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
            : 'grid-cols-1'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {sortedTasks.length > 0 ? (
            sortedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleStatus={onToggleStatus}
                onToggleComplete={onToggleComplete}
                onDelete={onDeleteTask}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/5 text-gray-600 mb-4">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white">No tasks found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your filters or add a new task.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default TasksPage
