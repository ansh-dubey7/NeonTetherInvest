import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Lock, Bell, X, Eye, EyeOff } from 'lucide-react'

const SecuritySettings = () => {
  const [loginAlerts, setLoginAlerts] = useState(true)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  })
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handlePasswordChange = () => {
    // Handle password change logic
    console.log('Password change submitted')
    setIsPasswordModalOpen(false)
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  const togglePasswordVisibility = (field) => {
    setShowPasswords({ ...showPasswords, [field]: !showPasswords[field] })
  }

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B9D]/10 to-[#1E90FF]/10 opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF6B9D] to-transparent opacity-50" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#FF6B9D] to-[#C44569]">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Security Settings</h2>
              <p className="text-sm text-[#a9b0b6]">Manage your account security</p>
            </div>
          </div>

          {/* Settings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Change Password */}
            <motion.div
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1E90FF]/20">
                    <Lock size={20} className="text-[#1E90FF]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#E0E0E0]">Password</h3>
                    <p className="text-xs text-[#a9b0b6]">Last changed 30 days ago</p>
                  </div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsPasswordModalOpen(true)}
                className="w-full px-4 py-2 rounded-xl bg-gradient-to-r from-[#1E90FF] to-[#1565C0] text-white font-semibold text-sm shadow-lg hover:shadow-[#1E90FF]/50 transition-all"
              >
                Change Password
              </motion.button>
            </motion.div>

            {/* Login Alerts */}
            <motion.div
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#00FFB3]/20">
                    <Bell size={20} className="text-[#00FFB3]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#E0E0E0]">Login Alerts</h3>
                    <p className="text-xs text-[#a9b0b6]">Get notified of new logins</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#a9b0b6]">Email notifications</span>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setLoginAlerts(!loginAlerts)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    loginAlerts ? 'bg-[#00FFB3]' : 'bg-white/20'
                  }`}
                >
                  <motion.div
                    animate={{ x: loginAlerts ? 28 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-lg"
                  />
                </motion.button>
              </div>
            </motion.div>

            {/* Two-Factor Authentication */}
            <motion.div
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#FFD700]/20">
                    <Shield size={20} className="text-[#FFD700]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#E0E0E0]">2FA Authentication</h3>
                    <p className="text-xs text-[#a9b0b6]">Extra layer of security</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-semibold">
                  Coming Soon
                </span>
              </div>
            </motion.div>

            {/* Session Management */}
            <motion.div
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#FF6B9D]/20">
                    <Lock size={20} className="text-[#FF6B9D]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#E0E0E0]">Active Sessions</h3>
                    <p className="text-xs text-[#a9b0b6]">1 device logged in</p>
                  </div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#E0E0E0] font-semibold text-sm transition-all"
              >
                Manage Sessions
              </motion.button>
            </motion.div>
          </div>

          {/* Security Tips */}
          <div className="mt-6 p-4 rounded-xl border border-[#00FFB3]/20 bg-[#00FFB3]/5">
            <p className="text-sm text-[#cfd3d6] leading-relaxed">
              <span className="text-[#00FFB3] font-semibold">Security Tip:</span> Use a strong, unique password and enable login alerts to keep your account secure. Never share your password with anyone.
            </p>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      <AnimatePresence>
        {isPasswordModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsPasswordModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0A0F1E] backdrop-blur-xl p-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B9D]/10 to-[#1E90FF]/10 opacity-50" />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-[#E0E0E0]">Change Password</h3>
                  <button
                    onClick={() => setIsPasswordModalOpen(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <X size={20} className="text-[#a9b0b6]" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Current Password</label>
                    <div className="relative">
                      <input
                        type={showPasswords.current ? 'text' : 'password'}
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        className="w-full px-4 py-3 pr-12 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('current')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        {showPasswords.current ? (
                          <EyeOff size={18} className="text-[#a9b0b6]" />
                        ) : (
                          <Eye size={18} className="text-[#a9b0b6]" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">New Password</label>
                    <div className="relative">
                      <input
                        type={showPasswords.new ? 'text' : 'password'}
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        className="w-full px-4 py-3 pr-12 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                        placeholder="Enter new password"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('new')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        {showPasswords.new ? (
                          <EyeOff size={18} className="text-[#a9b0b6]" />
                        ) : (
                          <Eye size={18} className="text-[#a9b0b6]" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Confirm New Password</label>
                    <div className="relative">
                      <input
                        type={showPasswords.confirm ? 'text' : 'password'}
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        className="w-full px-4 py-3 pr-12 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                        placeholder="Confirm new password"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('confirm')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        {showPasswords.confirm ? (
                          <EyeOff size={18} className="text-[#a9b0b6]" />
                        ) : (
                          <Eye size={18} className="text-[#a9b0b6]" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePasswordChange}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B9D] to-[#C44569] text-white font-semibold shadow-lg hover:shadow-[#FF6B9D]/50 transition-all"
                  >
                    Update Password
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsPasswordModalOpen(false)}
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

export default SecuritySettings
