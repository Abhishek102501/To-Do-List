import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import LoginPage from './components/auth/LoginPage'
import SignupPage from './components/auth/SignupPage'
import MainLayout from './components/layout/MainLayout'
import TaskModal from './components/TaskModal'
import DashboardHome from './components/pages/DashboardHome'
import TasksPage from './components/pages/TasksPage'
import CalendarPage from './components/pages/CalendarPage'
import AnalyticsPage from './components/pages/AnalyticsPage'
import SettingsPage from './components/pages/SettingsPage'
import apiService from './services/api'
import { Toaster, toast } from 'react-hot-toast'

const Dashboard = () => {
  const [tasks, setTasks] = useState([])
  const [activities, setActivities] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const { user } = useAuth()

  const addActivity = (message, type = 'info') => {
    const newActivity = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    }
    setActivities(prev => [newActivity, ...prev.slice(0, 4)])
  }

  const loadTasks = async () => {
    try {
      setLoading(true)
      const response = await apiService.getTasks(0, 100)
      const tasksData = response.content || response
      
      const transformedTasks = tasksData.map(task => ({
        id: task.id,
        name: task.title,
        title: task.title,
        description: task.description,
        priority: task.priority?.toLowerCase() || 'medium',
        status: mapBackendStatus(task.status),
        createdAt: new Date(task.createdAt),
        dueDate: task.dueDate,
        overdue: task.overdue,
        completed: task.completed || task.status === 'COMPLETED',
        category: task.category,
        tags: task.tags || []
      }))
      
      setTasks(transformedTasks)
    } catch (error) {
      console.error('Failed to load tasks:', error)
      toast.error('Failed to sync tasks')
    } finally {
      setLoading(false)
    }
  }

  const mapBackendStatus = (s) => (s === 'COMPLETED' ? 'done' : s === 'IN_PROGRESS' ? 'in-progress' : 'todo')
  const mapFrontendStatus = (s) => (s === 'done' ? 'COMPLETED' : s === 'in-progress' ? 'IN_PROGRESS' : 'TODO')
  const mapFrontendPriority = (p) => p.toUpperCase()

  useEffect(() => {
    if (user) loadTasks()
  }, [user])

  const toggleTaskStatus = async (taskId) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return
    const statuses = ['todo', 'in-progress', 'done']
    const nextStatus = statuses[(statuses.indexOf(task.status) + 1) % 3]

    try {
      await apiService.updateTaskStatus(taskId, mapFrontendStatus(nextStatus))
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: nextStatus, completed: nextStatus === 'done' } : t))
      addActivity(`Updated "${task.name}" to ${nextStatus}`, 'status')
    } catch (err) {
      toast.error('Update failed')
    }
  }

  const toggleTaskComplete = async (taskId) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return
    const newStatus = task.completed ? 'todo' : 'done'

    try {
      await apiService.updateTaskStatus(taskId, mapFrontendStatus(newStatus))
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus, completed: newStatus === 'done' } : t))
    } catch (err) {
      toast.error('Update failed')
    }
  }

  const addTask = async (taskData) => {
    try {
      const payload = {
        title: taskData.name,
        description: taskData.description,
        priority: mapFrontendPriority(taskData.priority),
        status: mapFrontendStatus(taskData.status),
        dueDate: taskData.dueDate ? `${taskData.dueDate}T23:59:59` : null,
        tags: taskData.tags
      }
      const newTask = await apiService.createTask(payload)
      const transformed = {
        ...newTask,
        id: newTask.id,
        name: newTask.title,
        priority: newTask.priority.toLowerCase(),
        status: mapBackendStatus(newTask.status),
        completed: newTask.status === 'COMPLETED',
        tags: newTask.tags || []
      }
      setTasks(prev => [...prev, transformed])
      toast.success('Task added!')
    } catch (err) {
      toast.error('Failed to add task')
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await apiService.deleteTask(taskId)
      setTasks(prev => prev.filter(t => t.id !== taskId))
      toast.success('Task removed')
    } catch (err) {
      toast.error('Delete failed')
    }
  }

  const filteredTasks = tasks.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()))

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-[#0f0f1a]">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-accent-purple/30 border-t-accent-purple" />
    </div>
  )

  return (
    <MainLayout onAddTaskClick={() => setIsModalOpen(true)}>
      <Routes>
        <Route path="/" element={
          <DashboardHome 
            tasks={tasks} 
            activities={activities} 
            onToggleStatus={toggleTaskStatus}
            onToggleComplete={toggleTaskComplete}
            onAddTask={() => setIsModalOpen(true)}
            onDeleteTask={deleteTask}
          />
        } />
        <Route path="/tasks" element={
          <TasksPage 
            tasks={filteredTasks} 
            onToggleStatus={toggleTaskStatus}
            onToggleComplete={toggleTaskComplete}
            onAddTask={() => setIsModalOpen(true)}
            onDeleteTask={deleteTask}
          />
        } />
        <Route path="/calendar" element={<CalendarPage tasks={tasks} />} />
        <Route path="/analytics" element={<AnalyticsPage tasks={tasks} />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={addTask} 
      />
    </MainLayout>
  )
}

const AuthWrapper = () => {
  const [authMode, setAuthMode] = useState('login')
  const { user, loading } = useAuth()

  if (loading) return <div className="h-screen bg-[#0f0f1a]" />
  if (!user) return authMode === 'login' 
    ? <LoginPage onSwitchToSignup={() => setAuthMode('signup')} /> 
    : <SignupPage onSwitchToLogin={() => setAuthMode('login')} />

  return (
    <Router>
      <Dashboard />
    </Router>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a2e', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <AuthWrapper />
    </AuthProvider>
  )
}