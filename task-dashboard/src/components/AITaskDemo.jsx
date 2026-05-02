import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Sparkles, ArrowRight } from 'lucide-react'
import taskIntelligence from '../services/taskIntelligence'

const AITaskDemo = () => {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const demoExamples = [
    "Prepare for exam tomorrow",
    "Meeting with client at 3pm",
    "Buy groceries this weekend",
    "Submit urgent report by Friday",
    "Learn React hooks next week"
  ]

  const processTask = async () => {
    if (!input.trim()) return
    
    setLoading(true)
    try {
      const aiResult = taskIntelligence.processTask(input)
      setResult(aiResult)
    } catch (error) {
      console.error('AI processing failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 max-w-4xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <Brain className="text-accent-purple" size={24} />
        <h2 className="text-2xl font-bold text-white font-syne">AI Task Intelligence Demo</h2>
        <Sparkles className="text-yellow-400" size={20} />
      </div>

      {/* Input Section */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Enter a task description:
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && processTask()}
              placeholder="e.g., Prepare for exam tomorrow"
              className="search-input flex-1"
            />
            <button
              onClick={processTask}
              disabled={!input.trim() || loading}
              className="px-6 py-2 bg-gradient-to-r from-accent-purple to-accent-blue text-white rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Analyze'}
            </button>
          </div>
        </div>

        {/* Demo Examples */}
        <div>
          <p className="text-gray-400 text-sm mb-2">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {demoExamples.map((example, index) => (
              <button
                key={index}
                onClick={() => setInput(example)}
                className="text-xs px-3 py-1.5 rounded-full bg-white/10 text-gray-300 hover:bg-white/20 transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 text-accent-teal">
            <ArrowRight size={16} />
            <span className="font-medium">AI Analysis Results:</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Basic Info */}
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white font-medium mb-2">📝 Task Details</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="text-gray-400">Title:</span> <span className="text-white">{result.title}</span></div>
                  <div><span className="text-gray-400">Priority:</span> 
                    <span className={`ml-2 px-2 py-1 rounded text-xs ${
                      result.priority === 'High' ? 'bg-accent-red/20 text-accent-red' :
                      result.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-accent-teal/20 text-accent-teal'
                    }`}>
                      {result.priority}
                    </span>
                  </div>
                  {result.due_date && (
                    <div><span className="text-gray-400">Due Date:</span> <span className="text-white">{result.due_date}</span></div>
                  )}
                  {result.due_time && (
                    <div><span className="text-gray-400">Due Time:</span> <span className="text-white">{result.due_time}</span></div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {result.tags && result.tags.length > 0 && (
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="text-white font-medium mb-2">🏷️ Suggested Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag, index) => (
                      <span key={index} className="text-xs px-2 py-1 rounded-full bg-accent-purple/20 text-accent-purple">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Subtasks */}
            <div className="space-y-3">
              {result.subtasks && result.subtasks.length > 0 && (
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="text-white font-medium mb-2">✨ Generated Subtasks</h4>
                  <div className="space-y-2">
                    {result.subtasks.map((subtask, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 rounded-full bg-accent-teal"></div>
                        <span className="text-gray-300">{subtask}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reminders */}
              {result.reminders && result.reminders.length > 0 && (
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="text-white font-medium mb-2">⏰ Smart Reminders</h4>
                  <div className="space-y-2">
                    {result.reminders.map((reminder, index) => (
                      <div key={index} className="text-sm text-gray-300">
                        📅 {new Date(reminder).toLocaleString()}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* JSON Output */}
          <details className="mt-4">
            <summary className="text-gray-400 cursor-pointer hover:text-white transition-colors">
              View Raw JSON Output
            </summary>
            <pre className="mt-2 p-4 rounded-xl bg-black/30 text-xs text-gray-300 overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </details>
        </motion.div>
      )}
    </motion.div>
  )
}

export default AITaskDemo