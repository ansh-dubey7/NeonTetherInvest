import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Phone, MapPin, Calendar, Edit2, X, Camera } from 'lucide-react'

const ProfileSection = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [userData, setUserData] = useState({
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, Maharashtra',
    joinDate: 'January 15, 2024',
    kycStatus: 'Verified',
    avatar: null
  })

  const [editForm, setEditForm] = useState({ ...userData })

  const handleSave = () => {
    setUserData(editForm)
    setIsEditModalOpen(false)
  }

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent opacity-50" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
                <User size={20} className="text-white" />
              </div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Profile Information</h2>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold text-sm shadow-lg hover:shadow-[#00FFB3]/50 transition-all flex items-center gap-2"
            >
              <Edit2 size={16} />
              Edit Profile
            </motion.button>
          </div>

          {/* Profile Content */}
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                {userData.avatar ? (
                  <img src={userData.avatar} alt="Profile" className="w-full h-full rounded-2xl object-cover" />
                ) : (
                  userData.name.charAt(0)
                )}
              </div>
              <div className={`mt-3 px-3 py-1 rounded-full text-xs font-semibold text-center ${
                userData.kycStatus === 'Verified' 
                  ? 'bg-green-400/10 border border-green-400/20 text-green-400'
                  : 'bg-yellow-400/10 border border-yellow-400/20 text-yellow-400'
              }`}>
                {userData.kycStatus}
              </div>
            </div>

            {/* Info Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <User size={16} className="text-[#00FFB3]" />
                  <span className="text-xs text-[#a9b0b6]">Full Name</span>
                </div>
                <p className="text-base font-semibold text-[#E0E0E0]">{userData.name}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Mail size={16} className="text-[#1E90FF]" />
                  <span className="text-xs text-[#a9b0b6]">Email Address</span>
                </div>
                <p className="text-base font-semibold text-[#E0E0E0]">{userData.email}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Phone size={16} className="text-[#FFD700]" />
                  <span className="text-xs text-[#a9b0b6]">Phone Number</span>
                </div>
                <p className="text-base font-semibold text-[#E0E0E0]">{userData.phone}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} className="text-[#FF6B9D]" />
                  <span className="text-xs text-[#a9b0b6]">Location</span>
                </div>
                <p className="text-base font-semibold text-[#E0E0E0]">{userData.location}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 md:col-span-2">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={16} className="text-[#00FFB3]" />
                  <span className="text-xs text-[#a9b0b6]">Member Since</span>
                </div>
                <p className="text-base font-semibold text-[#E0E0E0]">{userData.joinDate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsEditModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0A0F1E] backdrop-blur-xl p-6 relative overflow-hidden"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
              
              <div className="relative">
                {/* Modal Header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-[#E0E0E0]">Edit Profile</h3>
                  <button
                    onClick={() => setIsEditModalOpen(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <X size={20} className="text-[#a9b0b6]" />
                  </button>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Full Name</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Email Address</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Location</label>
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                    />
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg hover:shadow-[#00FFB3]/50 transition-all"
                  >
                    Save Changes
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#E0E0E0] font-semibold transition-all"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ProfileSection
