import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { User, Camera, Mail, Shield, Bell, LogOut, Check } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function SettingsPage() {
  const { user, updateProfile, logout } = useAuth()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  })

  // Sync form data when user loads
  React.useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
      })
    }
  }, [user])

  const compressImage = (base64Str, maxWidth = 200, maxHeight = 200) => {
    return new Promise((resolve) => {
      const img = new Image()
      img.src = base64Str
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height
            height = maxHeight
          }
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.7)) // Compress to 70% quality JPEG
      }
    })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadstart = () => setLoading(true)
      reader.onloadend = async () => {
        try {
          const compressedBase64 = await compressImage(reader.result, 128, 128)
          await updateProfile({ profilePicture: compressedBase64 })
          setSuccess(true)
          setTimeout(() => setSuccess(false), 3000)
        } catch (error) {
          console.error('Failed to upload image:', error)
          alert('Failed to process image. Please try a different one.')
        } finally {
          setLoading(false)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await updateProfile(formData)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    }
    return user?.username?.substring(0, 2).toUpperCase() || 'U'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div>
        <h1 className="text-3xl font-bold text-white font-syne">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account and application preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        {/* Sidebar Tabs */}
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-accent-purple text-white font-medium transition-all">
            <User size={18} /> Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">
            <Shield size={18} /> Security
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">
            <Bell size={18} /> Notifications
          </button>
          <div className="pt-4 mt-4 border-t border-white/10">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-accent-red hover:bg-accent-red/10 transition-all"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Profile Section */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white font-syne mb-6">Profile Information</h3>

            <div className="flex flex-col sm:flex-row items-center gap-8 mb-8">
              {/* Avatar Upload */}
              <div className="relative group">
                <div className="w-32 h-32 rounded-full border-4 border-white/10 overflow-hidden bg-white/5 flex items-center justify-center text-3xl font-bold text-white font-syne">
                  {user?.profilePicture ? (
                    <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    getUserInitials()
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current.click()}
                  className="absolute bottom-0 right-0 p-2.5 rounded-full bg-accent-purple text-white shadow-lg transform transition-transform group-hover:scale-110"
                >
                  <Camera size={18} />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h4 className="text-white font-semibold text-lg">{user?.username}</h4>
                <p className="text-gray-400 text-sm mb-4">Upload a new avatar. JPG, GIF or PNG. Max size of 800K</p>
                <button
                  onClick={() => fileInputRef.current.click()}
                  className="px-4 py-2 rounded-lg border border-white/10 text-white text-sm hover:bg-white/5 transition-colors"
                >
                  Upload New Photo
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">First Name</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="search-input w-full"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="search-input w-full"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="search-input w-full pl-10"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 rounded-xl bg-accent-purple text-white font-medium hover:bg-accent-purple/90 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                {success && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-accent-teal text-sm flex items-center gap-1"
                  >
                    <Check size={16} /> Changes saved successfully!
                  </motion.span>
                )}
              </div>
            </form>
          </div>

          {/* Account Settings */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white font-syne mb-4 text-accent-red">Danger Zone</h3>
            <p className="text-gray-400 text-sm mb-6">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="px-6 py-2.5 rounded-xl border border-accent-red/50 text-accent-red hover:bg-accent-red/10 transition-all font-medium">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
