// Simple AI Task Enhancement Utility
// Lightweight version without complex dependencies

export const enhanceTask = (taskInput) => {
  if (!taskInput || typeof taskInput !== 'string') {
    return null
  }

  const input = taskInput.toLowerCase().trim()
  
  // Priority detection
  let priority = 'medium'
  if (input.includes('urgent') || input.includes('asap') || input.includes('critical') || 
      input.includes('important') || input.includes('tomorrow') || input.includes('today')) {
    priority = 'high'
  } else if (input.includes('someday') || input.includes('eventually') || 
             input.includes('optional') || input.includes('maybe')) {
    priority = 'low'
  }

  // Date extraction
  let dueDate = null
  const today = new Date()
  
  if (input.includes('tomorrow')) {
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)
    dueDate = tomorrow.toISOString().split('T')[0]
  } else if (input.includes('today')) {
    dueDate = today.toISOString().split('T')[0]
  } else if (input.includes('next week')) {
    const nextWeek = new Date(today)
    nextWeek.setDate(today.getDate() + 7)
    dueDate = nextWeek.toISOString().split('T')[0]
  }

  // Simple subtask generation
  let subtasks = []
  if (input.includes('exam') || input.includes('test')) {
    subtasks = ['Review materials', 'Practice questions', 'Create study plan']
  } else if (input.includes('meeting') || input.includes('call')) {
    subtasks = ['Prepare agenda', 'Review documents', 'Set up meeting']
  } else if (input.includes('project') || input.includes('assignment')) {
    subtasks = ['Plan approach', 'Gather resources', 'Execute task']
  } else if (input.includes('buy') || input.includes('shop')) {
    subtasks = ['Research options', 'Compare prices', 'Make purchase']
  }

  // Tags
  const tags = []
  if (input.includes('work') || input.includes('meeting') || input.includes('project')) {
    tags.push('work')
  }
  if (input.includes('personal') || input.includes('family')) {
    tags.push('personal')
  }
  if (input.includes('urgent') || input.includes('asap')) {
    tags.push('urgent')
  }
  if (input.includes('learn') || input.includes('study')) {
    tags.push('learning')
  }

  return {
    originalInput: taskInput,
    enhancedTitle: taskInput.replace(/\b(urgent|asap|tomorrow|today)\b/gi, '').trim(),
    priority,
    dueDate,
    subtasks,
    tags,
    aiEnhanced: true
  }
}

// Quick priority check
export const getPriority = (text) => {
  const input = text.toLowerCase()
  if (input.includes('urgent') || input.includes('asap') || input.includes('tomorrow')) {
    return 'high'
  }
  if (input.includes('someday') || input.includes('maybe')) {
    return 'low'
  }
  return 'medium'
}

// Extract due date
export const extractDate = (text) => {
  const input = text.toLowerCase()
  const today = new Date()
  
  if (input.includes('tomorrow')) {
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }
  
  if (input.includes('today')) {
    return today.toISOString().split('T')[0]
  }
  
  return null
}