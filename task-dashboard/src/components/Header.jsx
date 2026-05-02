import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, User, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import ProfileAvatar from './ProfileAvatar'

const Header = ({ searchQuery, onSearchChange }) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const { user, logout } = useAuth()

  const getCurrentDate = () => {
    const now = new Date()
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }
    return now.toLocaleDateString('en-US', options)
  }

  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    }
    if (user?.username) {
      return user.username.substring(0, 2).toUpperCase()
    }
    return 'U'
  }

  const getUserDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`
    }
    return user?.username || "Abhishek Dubey"
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="glass-card m-6 p-4 border border-white/10"
    >
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search tasks by name..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input pl-10 w-80"
            />
          </div>
          
          {/* Current Date */}
          <div className="text-gray-300 font-medium">
            {getCurrentDate()}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Notification Bell */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-tooltip="Notifications"
            className="tooltip-btn relative p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
          >
            <Bell className="text-gray-400 hover:text-white transition-colors" size={20} />
            <div className="notification-badge"></div>
          </motion.div>

          {/* User Avatar with Dropdown */}
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDropdown(!showDropdown)}
              data-tooltip="Account"
              className="tooltip-btn flex items-center space-x-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
            >
              <ProfileAvatar size="default" />
              <span className="text-white font-medium">{getUserDisplayName()}</span>
              <ChevronDown 
                className={`text-gray-400 transition-transform duration-200 ${
                  showDropdown ? 'rotate-180' : ''
                }`} 
                size={16} 
              />
            </motion.div>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="dropdown"
                >
                  <div className="px-3 py-2 border-b border-white/10">
                    <p className="text-sm font-medium text-white">
                      {getUserDisplayName()}
                    </p>
                    <p className="text-xs text-gray-400">
                      {user?.email || 'abhishek@taskflow.com'}
                    </p>
                  </div>
                  
                  <div className="py-2">
                    <div className="dropdown-item">
                      <User size={16} />
                      <span>Profile</span>
                    </div>
                    <div className="dropdown-item">
                      <Settings size={16} />
                      <span>Settings</span>
                    </div>
                    <div className="border-t border-white/10 my-2"></div>
                    <div className="dropdown-item text-accent-red" onClick={logout}>
                      <LogOut size={16} />
                      <span>Logout</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header