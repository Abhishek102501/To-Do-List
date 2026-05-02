import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import ProfileAvatar from './ProfileAvatar'

const Sidebar = ({ collapsed, onToggle, onCloseMobile }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, path: '/tasks' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, path: '/calendar' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' }
  ]

  const handleNav = (path) => {
    navigate(path)
    if (onCloseMobile) onCloseMobile()
  }

  const getUserDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`
    }
    return user?.username || 'Abhishek Dubey'
  }

  return (
    <div
      className={`h-full flex flex-col bg-[#13131f] border-r border-white/5 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
        {!collapsed && (
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-syne text-xl font-bold text-white cursor-pointer select-none"
            onClick={() => handleNav('/')}
          >
            TaskFlow
          </motion.h1>
        )}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <motion.div
              key={item.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div
                onClick={() => handleNav(item.path)}
                className={`sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-accent-purple/10 text-accent-purple' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-accent-purple' : 'text-gray-400'} />
                {!collapsed && (
                  <span className="font-medium text-sm">
                    {item.label}
                  </span>
                )}
              </div>
            </motion.div>
          )
        })}
      </nav>

      {/* User Profile */}
      {!collapsed && (
        <div className="p-4 border-t border-white/5">
          <div 
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer overflow-hidden border border-white/5"
            onClick={() => handleNav('/settings')}
          >
            <ProfileAvatar size="default" />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{getUserDisplayName()}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email || 'abhishek@taskflow.com'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Sidebar