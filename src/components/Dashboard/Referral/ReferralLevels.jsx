import React from 'react'
import { motion } from 'framer-motion'
import { Award, TrendingUp } from 'lucide-react'

const ReferralLevels = () => {
  // Same referral levels from ReferralRewards.jsx
  const referralLevels = [
    { 
      level: 'L1 - Elite', 
      bonus: '10%', 
      plan: 'Elite Plan',
      requirement: '₹50,000+ / 5,000+ USDT',
      color: 'from-[#FF6B9D] to-[#C44569]'
    },
    { 
      level: 'L2 - Premium', 
      bonus: '5%', 
      plan: 'Premium Plan',
      requirement: '₹25,000-₹50,000 / 2,500-5,000 USDT',
      color: 'from-[#FFD700] to-[#FFA500]'
    },
    { 
      level: 'L3 - Standard', 
      bonus: '2%', 
      plan: 'Standard Plan',
      requirement: '₹10,000-₹25,000 / 1,000-2,500 USDT',
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    { 
      level: 'L4 - Basic', 
      bonus: '1%', 
      plan: 'Basic Plan',
      requirement: '₹500-₹10,000 / 10-5,000 USDT',
      color: 'from-[#00FFB3] to-[#1E90FF]'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#FFA500]">
            <Award size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Referral Levels & Bonuses</h2>
            <p className="text-sm text-[#a9b0b6]">Earn commission based on your referral's investment plan</p>
          </div>
        </div>

        {/* Levels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {referralLevels.map((level, index) => (
            <motion.div
              key={level.level}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 relative overflow-hidden group cursor-pointer"
            >
              {/* Hover Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${level.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              
              <div className="relative">
                {/* Level Badge */}
                <div className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${level.color} mb-4`}>
                  <span className="text-white text-sm font-bold">{level.level}</span>
                </div>

                {/* Plan Name */}
                <h3 className="text-lg font-bold text-[#E0E0E0] mb-2">{level.plan}</h3>

                {/* Bonus Percentage */}
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp size={18} className={`bg-gradient-to-r ${level.color} bg-clip-text text-transparent`} />
                  <span className={`text-3xl font-bold bg-gradient-to-r ${level.color} bg-clip-text text-transparent`}>
                    {level.bonus}
                  </span>
                  <span className="text-sm text-[#a9b0b6]">commission</span>
                </div>

                {/* Requirement */}
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs text-[#a9b0b6] mb-1">Investment Range</p>
                  <p className="text-sm text-[#E0E0E0] font-medium">{level.requirement}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-6 rounded-xl border border-[#00FFB3]/20 bg-[#00FFB3]/5 p-4">
          <p className="text-sm text-[#cfd3d6]">
            <span className="text-[#00FFB3] font-semibold">How it works:</span> When your referral makes a deposit, you earn a commission based on their investment plan. Higher plans = higher commission rates!
          </p>
        </div>
      </div>
    </div>
  )
}

export default ReferralLevels
