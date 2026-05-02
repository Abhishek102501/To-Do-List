import React, { createContext, useContext, useState, useEffect } from 'react'
import apiService from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token')
    if (token) {
      // If it's a local fallback token, enable local mode
      if (token.startsWith('local.')) {
        apiService.useLocal = true
      }
      const userData = apiService.getCurrentUser()
      if (userData) {
        setUser(userData)
      }
    }
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    try {
      const response = await apiService.login(credentials)
      const userData = apiService.getCurrentUser()
      setUser(userData)
      return response
    } catch (error) {
      throw error
    }
  }

  const signup = async (userData) => {
    try {
      return await apiService.signup(userData)
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    apiService.logout()
    setUser(null)
  }

  const updateProfile = async (updates) => {
    try {
      const updatedUser = await apiService.updateCurrentUser(updates)
      setUser(updatedUser)
      return updatedUser
    } catch (error) {
      throw error
    }
  }

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}