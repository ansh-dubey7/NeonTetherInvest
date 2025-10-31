import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Sparkles, X } from 'lucide-react'

const RewardModal = ({ open, reward, onClose, onClaim }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0A0F1E] backdrop-blur-xl p-6 relative overflow-hidden text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 via-[#1E90FF]/10 to-[#FF6B9D]/10 opacity-70" />
            
            <div className="relative">
              <div className="flex justify-end">
                <button onClick={onClose} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <X size={18} className="text-[#a9b0b6]" />
                </button>
              </div>

              <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] flex items-center justify-center shadow-[0_0_40px_rgba(30,144,255,0.6)]">
                <Gift size={28} className="text-white" />
              </div>

              <h3 className="text-2xl font-bold text-[#E0E0E0] mb-1">Congratulations!</h3>
              <p className="text-sm text-[#a9b0b6] mb-4">You've won</p>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="inline-flex px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0A0F1E] font-extrabold text-lg"
              >
                {reward || '—'}
              </motion.div>

              <div className="mt-6 flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClaim}
                  className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg hover:shadow-[#00FFB3]/50 transition-all"
                >
                  Claim Reward
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#E0E0E0] font-semibold transition-all"
                >
                  Close
                </motion.button>
              </div>

              <p className="text-xs text-[#a9b0b6] mt-4">
                Rewards are credited to your Bonus Wallet. ROI Booster applies to the next cycle.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default RewardModal
