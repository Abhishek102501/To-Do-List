import React, { useState } from 'react'
import ReactDOM from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Flag, Tag, Plus, MessageSquare, Sparkles } from 'lucide-react'
import { analyzeTask } from '../utils/aiAssistant'
import { toast } from 'react-hot-toast'

const PRESET_TAGS = ['Personal', 'Work', 'Urgent', 'Study', 'Health']

const TaskModal = ({ isOpen, onClose, onAdd }) => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    dueDate: '',
    tags: []
  })
  const [tagInput, setTagInput] = useState('')

  const handleAIAssist = () => {
    if (!form.name.trim()) return;
    console.log('🤖 AI Analyzing:', form.name);
    const analysis = analyzeTask(form.name);
    if (analysis) {
      setForm(prev => ({
        ...prev,
        name: analysis.title,
        priority: analysis.priority.toLowerCase(),
        dueDate: analysis.dueDate || prev.dueDate,
        tags: [...new Set([...prev.tags, analysis.category])]
      }));
      toast.success('Task enhanced with AI ✨');
      console.log('✨ AI Result:', analysis);
    } else {
      toast.error('Input too short for AI analysis');
    }
  };

  const handleAdd = () => {
    if (!form.name.trim()) return
    onAdd(form)
    setForm({
      name: '',
      description: '',
      priority: 'medium',
      status: 'todo',
      dueDate: '',
      tags: []
    })
    onClose()
  }

  const togglePresetTag = (tag) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }))
  }

  const addCustomTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm(prev => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }))
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  if (!isOpen) return null

  return ReactDOM.createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#1a1a2e] border border-white/10 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 p-6">
            <h2 className="text-xl font-bold text-white font-syne">Create New Task</h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {/* Task Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-400">Task Name</label>
              <div className="relative group">
                <input
                  autoFocus
                  type="text"
                  placeholder="What needs to be done? (e.g. Study for math exam tomorrow)"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 p-3.5 pr-12 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-purple/50 focus:border-accent-purple/50 transition-all"
                />
                <button
                  type="button"
                  onClick={handleAIAssist}
                  disabled={!form.name.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-accent-purple/20 text-accent-purple hover:bg-accent-purple hover:text-white transition-all disabled:opacity-0 disabled:pointer-events-none"
                  title="AI Enhance"
                >
                  <Sparkles size={18} />
                </button>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-400 flex items-center gap-2">
                <MessageSquare size={14} /> Description
              </label>
              <textarea
                placeholder="Add some details..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full min-h-[100px] rounded-xl bg-white/5 border border-white/10 p-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-purple/50 focus:border-accent-purple/50 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Priority */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-400 flex items-center gap-2">
                  <Flag size={14} /> Priority
                </label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-purple/50 transition-all"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              {/* Due Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-400 flex items-center gap-2">
                  <Calendar size={14} /> Due Date
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-purple/50 transition-all [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-400 flex items-center gap-2">
                <Tag size={14} /> Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {PRESET_TAGS.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => togglePresetTag(tag)}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${
                      form.tags.includes(tag)
                        ? 'bg-accent-purple/20 border-accent-purple/50 text-accent-purple'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Custom tag..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCustomTag() } }}
                  className="flex-1 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-purple/50 transition-all"
                />
                <button
                  type="button"
                  onClick={addCustomTag}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-white/5 p-6">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!form.name.trim()}
              className="px-8 py-2.5 rounded-xl bg-accent-purple text-white font-medium shadow-lg shadow-accent-purple/20 hover:bg-accent-purple/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Create Task
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  )
}

export default TaskModal
