// 🧠 Intelligent Task Processing Service
// Analyzes user input and enhances tasks with smart automation

class TaskIntelligenceService {
  constructor() {
    // Priority keywords mapping
    this.priorityKeywords = {
      high: ['urgent', 'asap', 'critical', 'important', 'deadline', 'tomorrow', 'today', 'now', 'emergency', 'rush'],
      medium: ['next week', 'soon', 'this week', 'upcoming', 'scheduled', 'meeting', 'call', 'review'],
      low: ['someday', 'eventually', 'optional', 'when possible', 'later', 'maybe', 'consider']
    }

    // Common task patterns and their subtasks
    this.taskPatterns = {
      'exam|test|quiz': [
        'Review study materials',
        'Create study schedule',
        'Practice previous questions',
        'Take mock tests',
        'Prepare notes summary'
      ],
      'meeting|call|interview': [
        'Prepare agenda',
        'Review relevant documents',
        'Set up meeting room/link',
        'Send calendar invites',
        'Prepare presentation if needed'
      ],
      'project|assignment|report': [
        'Research and gather information',
        'Create outline/structure',
        'Write first draft',
        'Review and edit',
        'Submit final version'
      ],
      'presentation|demo': [
        'Define key points',
        'Create slides/materials',
        'Practice delivery',
        'Prepare for Q&A',
        'Test technical setup'
      ],
      'travel|trip|vacation': [
        'Book transportation',
        'Reserve accommodation',
        'Plan itinerary',
        'Pack essentials',
        'Arrange travel documents'
      ],
      'shopping|buy|purchase': [
        'Research options',
        'Compare prices',
        'Check reviews',
        'Make purchase decision',
        'Complete transaction'
      ],
      'learn|study|course': [
        'Set learning goals',
        'Find resources/materials',
        'Create study schedule',
        'Practice regularly',
        'Track progress'
      ]
    }

    // Time extraction patterns
    this.timePatterns = [
      { pattern: /(\d{1,2}):(\d{2})\s*(am|pm)/i, format: '24h' },
      { pattern: /(\d{1,2})\s*(am|pm)/i, format: '12h' },
      { pattern: /at\s+(\d{1,2}):(\d{2})/i, format: '24h' },
      { pattern: /at\s+(\d{1,2})\s*(am|pm)/i, format: '12h' }
    ]

    // Date extraction patterns
    this.datePatterns = [
      { pattern: /tomorrow/i, offset: 1 },
      { pattern: /today/i, offset: 0 },
      { pattern: /next week/i, offset: 7 },
      { pattern: /this week/i, offset: 3 },
      { pattern: /(\d{1,2})\/(\d{1,2})\/(\d{4})/i, format: 'mdy' },
      { pattern: /(\d{4})-(\d{1,2})-(\d{1,2})/i, format: 'ymd' }
    ]
  }

  // 🧠 Main processing function
  processTask(userInput) {
    const analysis = this.analyzeTask(userInput)
    
    return {
      title: analysis.title,
      description: analysis.description,
      priority: analysis.priority,
      due_date: analysis.dueDate,
      due_time: analysis.dueTime,
      subtasks: analysis.subtasks,
      reminders: analysis.reminders,
      tags: analysis.suggestedTags
    }
  }

  // 🔍 Analyze task input
  analyzeTask(input) {
    const cleanInput = input.trim()
    
    return {
      title: this.extractTitle(cleanInput),
      description: this.generateDescription(cleanInput),
      priority: this.detectPriority(cleanInput),
      dueDate: this.extractDate(cleanInput),
      dueTime: this.extractTime(cleanInput),
      subtasks: this.generateSubtasks(cleanInput),
      reminders: this.suggestReminders(cleanInput),
      suggestedTags: this.suggestTags(cleanInput)
    }
  }

  // 📝 Extract main title
  extractTitle(input) {
    // Remove time and date references for cleaner title
    let title = input
      .replace(/\b(at|on|by|before|after)\s+\d{1,2}:?\d{0,2}\s*(am|pm)?\b/gi, '')
      .replace(/\b(tomorrow|today|next week|this week)\b/gi, '')
      .replace(/\b(urgent|asap|important)\b/gi, '')
      .trim()

    // Capitalize first letter
    return title.charAt(0).toUpperCase() + title.slice(1)
  }

  // 📄 Generate description
  generateDescription(input) {
    const hasTimeOrDate = this.extractDate(input) || this.extractTime(input)
    const priority = this.detectPriority(input)
    
    let description = `Task: ${input}`
    
    if (hasTimeOrDate) {
      description += '\n⏰ Time-sensitive task'
    }
    
    if (priority === 'High') {
      description += '\n🔥 High priority - requires immediate attention'
    }
    
    return description
  }

  // 🔥 Detect priority based on keywords
  detectPriority(input) {
    const lowerInput = input.toLowerCase()
    
    // Check for high priority keywords
    for (const keyword of this.priorityKeywords.high) {
      if (lowerInput.includes(keyword)) {
        return 'High'
      }
    }
    
    // Check for low priority keywords
    for (const keyword of this.priorityKeywords.low) {
      if (lowerInput.includes(keyword)) {
        return 'Low'
      }
    }
    
    // Check for medium priority keywords
    for (const keyword of this.priorityKeywords.medium) {
      if (lowerInput.includes(keyword)) {
        return 'Medium'
      }
    }
    
    // Default to medium if no specific indicators
    return 'Medium'
  }

  // 📅 Extract date from natural language
  extractDate(input) {
    const today = new Date()
    
    for (const { pattern, offset, format } of this.datePatterns) {
      const match = input.match(pattern)
      if (match) {
        if (offset !== undefined) {
          const targetDate = new Date(today)
          targetDate.setDate(today.getDate() + offset)
          return targetDate.toISOString().split('T')[0]
        }
        
        if (format === 'mdy') {
          const [, month, day, year] = match
          return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
        }
        
        if (format === 'ymd') {
          const [, year, month, day] = match
          return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
        }
      }
    }
    
    return null
  }

  // ⏰ Extract time from natural language
  extractTime(input) {
    for (const { pattern, format } of this.timePatterns) {
      const match = input.match(pattern)
      if (match) {
        if (format === '12h') {
          const [, hour, period] = match
          let hour24 = parseInt(hour)
          if (period && period.toLowerCase() === 'pm' && hour24 !== 12) {
            hour24 += 12
          } else if (period && period.toLowerCase() === 'am' && hour24 === 12) {
            hour24 = 0
          }
          return `${hour24.toString().padStart(2, '0')}:00`
        }
        
        if (format === '24h') {
          const [, hour, minute] = match
          return `${hour.padStart(2, '0')}:${minute || '00'}`
        }
      }
    }
    
    return null
  }

  // ✨ Generate subtasks based on task type
  generateSubtasks(input) {
    const lowerInput = input.toLowerCase()
    
    for (const [pattern, subtasks] of Object.entries(this.taskPatterns)) {
      const regex = new RegExp(pattern, 'i')
      if (regex.test(lowerInput)) {
        // Return 3-4 most relevant subtasks
        return subtasks.slice(0, Math.min(4, subtasks.length))
      }
    }
    
    // Generic subtasks for unmatched patterns
    return [
      'Plan and organize approach',
      'Gather necessary resources',
      'Execute main task',
      'Review and finalize'
    ]
  }

  // ⏰ Suggest smart reminders
  suggestReminders(input) {
    const priority = this.detectPriority(input)
    const dueDate = this.extractDate(input)
    const dueTime = this.extractTime(input)
    
    if (!dueDate) return []
    
    const reminders = []
    const dueDateTime = new Date(`${dueDate}T${dueTime || '09:00'}:00`)
    
    switch (priority) {
      case 'High':
        // Multiple reminders for high priority
        reminders.push(
          new Date(dueDateTime.getTime() - 24 * 60 * 60 * 1000).toISOString(), // 1 day before
          new Date(dueDateTime.getTime() - 2 * 60 * 60 * 1000).toISOString(),  // 2 hours before
          new Date(dueDateTime.getTime() - 30 * 60 * 1000).toISOString()       // 30 minutes before
        )
        break
        
      case 'Medium':
        // Single reminder for medium priority
        reminders.push(
          new Date(dueDateTime.getTime() - 4 * 60 * 60 * 1000).toISOString()   // 4 hours before
        )
        break
        
      case 'Low':
        // Optional reminder for low priority
        reminders.push(
          new Date(dueDateTime.getTime() - 24 * 60 * 60 * 1000).toISOString()  // 1 day before
        )
        break
    }
    
    return reminders.filter(reminder => new Date(reminder) > new Date()) // Only future reminders
  }

  // 🏷️ Suggest relevant tags
  suggestTags(input) {
    const lowerInput = input.toLowerCase()
    const tags = []
    
    // Work-related tags
    if (/meeting|call|email|report|presentation/.test(lowerInput)) {
      tags.push('work')
    }
    
    // Personal tags
    if (/personal|family|health|exercise|hobby/.test(lowerInput)) {
      tags.push('personal')
    }
    
    // Learning tags
    if (/learn|study|course|exam|research/.test(lowerInput)) {
      tags.push('learning')
    }
    
    // Urgent tags
    if (/urgent|asap|critical|important/.test(lowerInput)) {
      tags.push('urgent')
    }
    
    // Shopping tags
    if (/buy|purchase|shop|order/.test(lowerInput)) {
      tags.push('shopping')
    }
    
    return tags
  }

  // 🎯 Quick task enhancement (for existing tasks)
  enhanceExistingTask(taskTitle) {
    const analysis = this.analyzeTask(taskTitle)
    
    return {
      suggestedPriority: analysis.priority,
      suggestedSubtasks: analysis.subtasks,
      suggestedTags: analysis.suggestedTags,
      estimatedDuration: this.estimateDuration(taskTitle)
    }
  }

  // ⏱️ Estimate task duration
  estimateDuration(input) {
    const lowerInput = input.toLowerCase()
    
    if (/meeting|call/.test(lowerInput)) return '1 hour'
    if (/email|message/.test(lowerInput)) return '15 minutes'
    if (/report|document/.test(lowerInput)) return '2-3 hours'
    if (/presentation/.test(lowerInput)) return '3-4 hours'
    if (/research/.test(lowerInput)) return '1-2 hours'
    if (/review/.test(lowerInput)) return '30 minutes'
    
    return '1 hour' // Default estimate
  }
}

// Export singleton instance
export default new TaskIntelligenceService()