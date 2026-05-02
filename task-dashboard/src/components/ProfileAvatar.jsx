import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const ProfileAvatar = ({ size = 'default', className = '' }) => {
  const { user } = useAuth()
  const [imageError, setImageError] = useState(false)
  
  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    }
    if (user?.username) {
      return user.username.substring(0, 2).toUpperCase()
    }
    return 'AD'
  }

  const profilePhotoUrl = user?.profilePicture || null
  const initials = getUserInitials()
  
  const sizeClasses = {
    small: 'w-8 h-8 text-xs',
    default: 'w-10 h-10 text-sm',
    large: 'w-12 h-12 text-base',
    xl: 'w-32 h-32 text-3xl'
  }
  
  const baseClasses = `${sizeClasses[size] || sizeClasses.default} rounded-full flex items-center justify-center font-bold transition-all duration-200 profile-avatar overflow-hidden select-none`
  
  if (imageError || !profilePhotoUrl) {
    return (
      <div className={`${baseClasses} bg-gradient-to-br from-accent-purple to-accent-blue text-white shadow-inner border border-white/10 ${className}`}>
        {initials}
      </div>
    )
  }
  
  return (
    <img
      src={profilePhotoUrl}
      alt={user?.username || "User"}
      className={`${baseClasses} object-cover border border-white/10 ${className}`}
      onError={() => setImageError(true)}
    />
  )
}

export default ProfileAvatar