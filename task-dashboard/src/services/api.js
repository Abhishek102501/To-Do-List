const API_BASE_URL = 'http://localhost:8081/api'

// ── Local storage keys ───────────────────────────────────────────
const USERS_KEY   = 'taskflow_users'
const USER_KEY    = 'taskflow_current_user'
const TASKS_KEY   = 'taskflow_tasks'

// ── Helpers for local fallback store ────────────────────────────
const getLocalUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
const saveLocalUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users))
const getLocalTasks = () => JSON.parse(localStorage.getItem(TASKS_KEY) || '[]')
const saveLocalTasks = (tasks) => localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))

// Build a fake JWT-like base64 token so getCurrentUser() still works
const makeLocalToken = (user) => {
  const payload = btoa(JSON.stringify({
    sub: user.id,
    username: user.username,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    // Do NOT put large base64 strings in the token
  }))
  return `local.${payload}.sig`
}

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token')
    this.useLocal = false   // flipped to true when backend is unreachable
  }

  setToken(token) {
    this.token = token
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
      localStorage.removeItem(USER_KEY)
    }
  }

  getHeaders() {
    const headers = { 'Content-Type': 'application/json' }
    if (this.token) headers['Authorization'] = `Bearer ${this.token}`
    return headers
  }

  async request(endpoint, options = {}) {
    // If we already know the backend is down, skip the fetch
    if (this.useLocal) throw new Error('LOCAL_MODE')

    const url = `${API_BASE_URL}${endpoint}`
    const config = { headers: this.getHeaders(), ...options }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        if (response.status === 401) {
          this.setToken(null)
          window.location.href = '/login'
          return
        }
        // Try to read a backend error message
        let message = `HTTP error! status: ${response.status}`
        try {
          const body = await response.json()
          message = body.message || body.error || message
        } catch (_) {}
        throw new Error(message)
      }

      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        return await response.json()
      }
      return response
    } catch (error) {
      // Network / CORS error → switch to local mode
      if (error.message !== 'LOCAL_MODE' &&
          (error instanceof TypeError || error.message.startsWith('Failed to fetch') || error.message.includes('NetworkError'))) {
        console.warn('Backend unreachable – switching to local mode')
        this.useLocal = true
        throw new Error('LOCAL_MODE')
      }
      throw error
    }
  }

  // ── Auth ──────────────────────────────────────────────────────
  async login(credentials) {
    try {
      const response = await this.request('/auth/signin', {
        method: 'POST',
        body: JSON.stringify(credentials),
      })
      if (response?.token) this.setToken(response.token)
      return response
    } catch (error) {
      if (error.message === 'LOCAL_MODE' || this.useLocal) {
        return this._localLogin(credentials)
      }
      throw error
    }
  }

  async signup(userData) {
    try {
      const response = await this.request('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
      })
      return response
    } catch (error) {
      if (error.message === 'LOCAL_MODE' || this.useLocal) {
        return this._localSignup(userData)
      }
      throw error
    }
  }

  logout() {
    this.setToken(null)
    this.useLocal = false
  }

  // ── Local auth fallback ───────────────────────────────────────
  _localSignup(userData) {
    const users = getLocalUsers()
    const { username, email, password, firstName, lastName } = userData

    if (!username || !email || !password) {
      throw new Error('Username, email and password are required.')
    }
    if (users.find(u => u.username === username)) {
      throw new Error('Username already taken. Please choose another.')
    }
    if (users.find(u => u.email === email)) {
      throw new Error('An account with this email already exists.')
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.')
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password,          // NOTE: plain-text is fine for a local demo
      firstName: firstName || '',
      lastName: lastName || '',
    }
    saveLocalUsers([...users, newUser])
    return { message: 'Account created successfully!' }
  }

  _localLogin(credentials) {
    const users = getLocalUsers()
    const { username, password } = credentials

    const user = users.find(u => u.username === username && u.password === password)
    if (!user) throw new Error('Invalid username or password.')

    const token = makeLocalToken(user)
    this.useLocal = true
    this.setToken(token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    return { token }
  }

  // ── Tasks (local fallback) ────────────────────────────────────
  async getTasks(page = 0, size = 50) {
    try {
      return await this.request(`/tasks?page=${page}&size=${size}`)
    } catch (error) {
      if (this.useLocal) return getLocalTasks()
      throw error
    }
  }

  async createTask(taskData) {
    try {
      return await this.request('/tasks', { method: 'POST', body: JSON.stringify(taskData) })
    } catch (error) {
      if (this.useLocal) {
        const task = {
          ...taskData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          completed: false,
          overdue: false,
        }
        saveLocalTasks([...getLocalTasks(), task])
        return task
      }
      throw error
    }
  }

  async updateTask(taskId, taskData) {
    try {
      return await this.request(`/tasks/${taskId}`, { method: 'PUT', body: JSON.stringify(taskData) })
    } catch (error) {
      if (this.useLocal) {
        const tasks = getLocalTasks().map(t => t.id === taskId ? { ...t, ...taskData } : t)
        saveLocalTasks(tasks)
        return tasks.find(t => t.id === taskId)
      }
      throw error
    }
  }

  async deleteTask(taskId) {
    try {
      return await this.request(`/tasks/${taskId}`, { method: 'DELETE' })
    } catch (error) {
      if (this.useLocal) {
        saveLocalTasks(getLocalTasks().filter(t => t.id !== taskId))
        return {}
      }
      throw error
    }
  }

  async updateTaskStatus(taskId, status) {
    try {
      return await this.request(`/tasks/${taskId}/status?status=${status}`, { method: 'PATCH' })
    } catch (error) {
      if (this.useLocal) {
        const tasks = getLocalTasks().map(t =>
          t.id === taskId ? { ...t, status, completed: status === 'COMPLETED' } : t
        )
        saveLocalTasks(tasks)
        return tasks.find(t => t.id === taskId)
      }
      throw error
    }
  }

  async searchTasks(keyword, page = 0, size = 50) {
    try {
      return await this.request(`/tasks/search?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`)
    } catch (error) {
      if (this.useLocal) {
        return getLocalTasks().filter(t =>
          (t.title || '').toLowerCase().includes(keyword.toLowerCase())
        )
      }
      throw error
    }
  }

  async getTasksByStatus(status, page = 0, size = 50) {
    try {
      return await this.request(`/tasks/status/${status}?page=${page}&size=${size}`)
    } catch (error) {
      if (this.useLocal) return getLocalTasks().filter(t => t.status === status)
      throw error
    }
  }

  async getTasksByPriority(priority, page = 0, size = 50) {
    try {
      return await this.request(`/tasks/priority/${priority}?page=${page}&size=${size}`)
    } catch (error) {
      if (this.useLocal) return getLocalTasks().filter(t => t.priority === priority)
      throw error
    }
  }

  async getOverdueTasks() {
    try {
      return await this.request('/tasks/overdue')
    } catch (error) {
      if (this.useLocal) return getLocalTasks().filter(t => t.overdue)
      throw error
    }
  }

  // Category methods
  async getCategories() {
    try { return await this.request('/categories') }
    catch (error) { if (this.useLocal) return []; throw error }
  }

  async createCategory(categoryData) {
    try {
      return await this.request('/categories', { method: 'POST', body: JSON.stringify(categoryData) })
    } catch (error) {
      if (this.useLocal) return { ...categoryData, id: Date.now().toString() }
      throw error
    }
  }

  // ── User helpers ─────────────────────────────────────────────
  getCurrentUser() {
    const token = this.token
    if (!token) return null

    try {
      // local token format:  "local.<base64payload>.sig"
      const parts = token.split('.')
      const payloadB64 = parts.length === 3 ? parts[1] : null
      if (!payloadB64) return null
      const payload = JSON.parse(atob(payloadB64))
      return {
        id: payload.sub,
        username: payload.username,
        email: payload.email,
        firstName: payload.firstName,
        lastName: payload.lastName,
        // profilePicture: payload.profilePicture, // removed from token
      }

      // Merge with full user data from localStorage if available
      if (this.useLocal) {
        const fullUser = JSON.parse(localStorage.getItem(USER_KEY) || '{}')
        if (fullUser.id === payload.sub) {
          return { ...userData, profilePicture: fullUser.profilePicture }
        }
      }
      return userData
    } catch (error) {
      console.error('Error parsing token:', error)
      return null
    }
  }

  isAuthenticated() {
    return !!this.token
  }

  async updateCurrentUser(updates) {
    if (this.useLocal) {
      const users = getLocalUsers()
      let currentUser = this.getCurrentUser()
      
      // Fallback if token is invalid but we have the user stored locally
      if (!currentUser) {
        try {
          currentUser = JSON.parse(localStorage.getItem(USER_KEY))
        } catch (e) {
          currentUser = null
        }
      }

      if (!currentUser) throw new Error('Not authenticated')

      const updatedUsers = users.map(u => {
        if (u.id === currentUser.id) {
          return { ...u, ...updates }
        }
        return u
      })
      saveLocalUsers(updatedUsers)

      // Refresh token and local storage with new data
      const updatedUser = updatedUsers.find(u => u.id === currentUser.id)
      const newToken = makeLocalToken(updatedUser)
      this.setToken(newToken)
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser))
      return updatedUser
    }

    // Real API implementation (mocked for now)
    return await this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    })
  }
}

export default new ApiService()