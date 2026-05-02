import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, User, Settings, LogOut, Menu } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import ProfileAvatar from '../ProfileAvatar'

const Navbar = ({ onMenuClick }) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const getUserDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`
    }
    return user?.username || "Abhishek Dubey"
  }

  return (
    <nav className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-white/5 bg-dark-primary/80 backdrop-blur-md px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 text-gray-400 hover:text-white lg:hidden"
        >
          <Menu size={24} />
        </button>
        
        {/* Search */}
        <div className="hidden md:flex relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-accent-purple transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            className="h-10 w-64 lg:w-96 rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-purple/50 focus:border-accent-purple/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent-red rounded-full border-2 border-dark-primary" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
          >
            <ProfileAvatar size="small" />
            <span className="hidden sm:inline-block text-sm font-medium text-white max-w-[120px] truncate">
              {getUserDisplayName()}
            </span>
            <ChevronDown size={14} className={`text-gray-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowDropdown(false)} 
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-56 origin-top-right z-20 rounded-2xl bg-[#1a1a2e] border border-white/10 p-2 shadow-2xl backdrop-blur-xl"
                >
                  <div className="px-3 py-2 mb-2 border-b border-white/5">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Account</p>
                    <p className="text-sm font-medium text-white truncate">{user?.email}</p>
                  </div>
                  
                  <button 
                    onClick={() => { navigate('/settings'); setShowDropdown(false) }}
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                  >
                    <User size={16} /> Profile Settings
                  </button>
                  <button 
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                  >
                    <Settings size={16} /> Preferences
                  </button>
                  
                  <div className="my-2 border-t border-white/5" />
                  
                  <button 
                    onClick={logout}
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm text-accent-red hover:bg-accent-red/10 rounded-xl transition-all"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
