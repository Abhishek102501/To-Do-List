/**
 * Intelligent Task Assistant Utility
 * Implements the logic for breaking down tasks, detecting priority, 
 * extracting dates, and categorizing tasks.
 */

export const analyzeTask = (input) => {
  if (!input || input.trim().length < 3) return null;

  const text = input.toLowerCase();
  
  // 1. Title Cleaning
  const title = input
    .replace(/\b(urgent|asap|tomorrow|today|next week|at|on|in)\b/gi, '')
    .replace(/\s\s+/g, ' ')
    .trim() || input;

  // 2. Priority Detection
  let priority = "MEDIUM";
  if (/\b(urgent|asap|critical|exam|meeting|submission|deadline|important)\b/i.test(text)) {
    priority = "HIGH";
  } else if (/\b(casual|flexible|someday|maybe|optional|whenever)\b/i.test(text)) {
    priority = "LOW";
  }

  // 3. Date & Time Extraction
  let dueDate = null;
  const now = new Date();
  if (text.includes('tomorrow')) {
    const d = new Date(now);
    d.setDate(now.getDate() + 1);
    dueDate = d.toISOString().split('T')[0];
  } else if (text.includes('today')) {
    dueDate = now.toISOString().split('T')[0];
  } else if (text.includes('next week')) {
    const d = new Date(now);
    d.setDate(now.getDate() + 7);
    dueDate = d.toISOString().split('T')[0];
  }

  // 4. Category Detection
  let category = "Personal";
  const categories = {
    Work: /\b(work|meeting|project|report|client|office|email|colleague)\b/i,
    Study: /\b(study|exam|homework|research|learn|reading|assignment|class)\b/i,
    Health: /\b(gym|workout|doctor|medicine|health|run|exercise|meditation)\b/i,
    Personal: /\b(buy|shop|call|home|family|friend|cleaning|laundry)\b/i
  };

  for (const [cat, regex] of Object.entries(categories)) {
    if (regex.test(text)) {
      category = cat;
      break;
    }
  }

  // 5. Task Breakdown (Mock logic for demonstration)
  let subtasks = [];
  if (category === "Study" || text.includes('exam')) {
    subtasks = ["Gather study materials", "Review core concepts", "Take practice quiz", "Summarize findings"];
  } else if (category === "Work" || text.includes('project')) {
    subtasks = ["Define objectives", "Identify key stakeholders", "Create timeline", "Execute phase one"];
  } else if (category === "Health" || text.includes('gym')) {
    subtasks = ["Pack gym bag", "Hydrate properly", "Complete 30min routine", "Post-workout stretch"];
  } else {
    subtasks = ["Break task into steps", "Gather necessary tools", "Execute and review"];
  }

  // 6. Suggestions
  const suggestions = [
    "Try using the Pomodoro technique for this task.",
    "Set a specific 30-minute window to focus on this.",
    "Review your progress after completing the first subtask."
  ];

  return {
    title: title.charAt(0).toUpperCase() + title.slice(1),
    priority,
    dueDate,
    category,
    subtasks,
    suggestions: suggestions.slice(0, 2)
  };
};
