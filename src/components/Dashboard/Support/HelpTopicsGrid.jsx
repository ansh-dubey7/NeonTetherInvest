import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, Clock, Gift, Shield, CreditCard, TrendingUp, X } from 'lucide-react'

const HelpTopicsGrid = () => {
  const [selectedTopic, setSelectedTopic] = useState(null)

  const topics = [
    {
      id: 1,
      title: 'Deposit Not Reflected',
      description: 'Your deposit hasn\'t appeared in your wallet',
      icon: CreditCard,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      solution: 'Deposits typically reflect within 5-10 minutes. If your deposit hasn\'t appeared after 30 minutes, please check: 1) Transaction hash on blockchain explorer, 2) Correct wallet address used, 3) Network confirmation status. Contact support with your transaction ID if the issue persists.'
    },
    {
      id: 2,
      title: 'Withdrawal Delay',
      description: 'Withdrawal is taking longer than expected',
      icon: Clock,
      color: 'from-[#1E90FF] to-[#1565C0]',
      solution: 'Withdrawals are processed within 24-48 hours. Delays may occur due to: 1) High transaction volume, 2) Additional security verification, 3) Bank processing times. Check your withdrawal status in the transaction history. For urgent matters, contact our support team.'
    },
    {
      id: 3,
      title: 'Referral Bonus Missing',
      description: 'Expected referral bonus not credited',
      icon: Gift,
      color: 'from-[#FFD700] to-[#FFA500]',
      solution: 'Referral bonuses are credited when: 1) Your referral makes a qualifying deposit, 2) They meet the minimum investment threshold, 3) KYC verification is complete. Bonuses appear in your Bonus Wallet within 24 hours. Verify referral activity in your dashboard.'
    },
    {
      id: 4,
      title: 'Account Verification',
      description: 'Issues with KYC or account verification',
      icon: Shield,
      color: 'from-[#FF6B9D] to-[#C44569]',
      solution: 'For successful verification: 1) Upload clear, unedited documents, 2) Ensure all corners are visible, 3) Documents must be valid and not expired. Verification takes 24-48 hours. Common rejections: blurry images, expired documents, name mismatch.'
    },
    {
      id: 5,
      title: 'ROI Not Updating',
      description: 'Daily ROI not reflecting in wallet',
      icon: TrendingUp,
      color: 'from-[#00FFB3] to-[#1E90FF]',
      solution: 'ROI is calculated daily at 00:00 UTC and credited within 1 hour. Ensure: 1) Your investment is active, 2) Minimum lock period is met, 3) No pending withdrawals affecting balance. ROI percentage depends on your investment plan tier.'
    },
    {
      id: 6,
      title: 'Login Issues',
      description: 'Cannot access your account',
      icon: AlertCircle,
      color: 'from-[#FF6B9D] to-[#C44569]',
      solution: 'If you can\'t login: 1) Reset password using "Forgot Password", 2) Clear browser cache and cookies, 3) Try a different browser, 4) Check if account is locked due to multiple failed attempts. Contact support if you\'ve forgotten your registered email.'
    }
  ]

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1E90FF] via-[#00FFB3] to-[#1E90FF] opacity-30" />
        
        <div className="relative">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Common Help Topics</h2>
            <p className="text-sm text-[#a9b0b6]">Quick solutions to frequently encountered issues</p>
          </div>

          {/* Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((topic, index) => {
              const Icon = topic.icon
              return (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => setSelectedTopic(topic)}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 relative overflow-hidden group cursor-pointer"
                >
                  {/* Hover Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all" />
                  
                  <div className="relative">
                    {/* Icon */}
                    <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${topic.color} shadow-lg mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon size={20} className="text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-base font-semibold text-[#E0E0E0] mb-2">{topic.title}</h3>
                    <p className="text-sm text-[#a9b0b6] mb-3">{topic.description}</p>

                    {/* Button */}
                    <button className={`text-sm font-semibold bg-gradient-to-r ${topic.color} bg-clip-text text-transparent group-hover:opacity-100 opacity-80 transition-opacity`}>
                      View Solution →
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Solution Modal */}
      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedTopic(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0A0F1E] backdrop-blur-xl p-6 relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${selectedTopic.color} opacity-10`} />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${selectedTopic.color}`}>
                      {React.createElement(selectedTopic.icon, { size: 24, className: 'text-white' })}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#E0E0E0]">{selectedTopic.title}</h3>
                      <p className="text-sm text-[#a9b0b6]">{selectedTopic.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedTopic(null)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <X size={20} className="text-[#a9b0b6]" />
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="text-lg font-semibold text-[#E0E0E0] mb-3">Solution</h4>
                  <p className="text-sm text-[#cfd3d6] leading-relaxed whitespace-pre-line">
                    {selectedTopic.solution}
                  </p>
                </div>

                <div className="mt-6 flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedTopic(null)}
                    className={`flex-1 px-6 py-3 rounded-xl bg-gradient-to-r ${selectedTopic.color} text-white font-semibold shadow-lg transition-all`}
                  >
                    Got It
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#E0E0E0] font-semibold transition-all"
                  >
                    Contact Support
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

export default HelpTopicsGrid
