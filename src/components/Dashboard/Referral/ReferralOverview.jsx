import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link2, Copy, CheckCircle, Users, TrendingUp, Gift, Award } from 'lucide-react'

const ReferralOverview = () => {
  const [copied, setCopied] = useState(false)
  
  const referralLink = 'https://roiinvestment.com/ref/USER123XYZ'
  const referralCode = 'USER123XYZ'

  // Mock referral stats
  const stats = [
    {
      label: 'Total Referrals',
      value: '24',
      icon: Users,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      change: '+3 this week'
    },
    {
      label: 'Active Referrals',
      value: '18',
      icon: TrendingUp,
      color: 'from-[#1E90FF] to-[#1565C0]',
      change: '75% active'
    },
    {
      label: 'Total Earnings',
      value: '₹12,450',
      icon: Gift,
      color: 'from-[#FFD700] to-[#FFA500]',
      change: '+₹850 this month'
    },
    {
      label: 'Bonus Level',
      value: 'L2',
      icon: Award,
      color: 'from-[#FF6B9D] to-[#C44569]',
      change: 'Premium tier'
    }
  ]

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
      
      <div className="relative">
        {/* Referral Link Section */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
              <Link2 size={20} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Your Referral Link</h2>
          </div>

          <div className="space-y-3">
            {/* Referral Code */}
            <div>
              <label className="text-sm text-[#a9b0b6] mb-2 block">Referral Code</label>
              <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[#00FFB3] font-mono text-lg font-bold text-center">{referralCode}</p>
              </div>
            </div>

            {/* Referral Link with Copy Button */}
            <div>
              <label className="text-sm text-[#a9b0b6] mb-2 block">Referral Link</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={referralLink}
                  readOnly
                  className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] font-mono text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopy}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg hover:shadow-[#00FFB3]/50 transition-all flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <CheckCircle size={18} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={18} />
                      Copy
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-4 relative overflow-hidden group"
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative">
                  <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${stat.color} mb-3`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <p className="text-sm text-[#a9b0b6] mb-1">{stat.label}</p>
                  <p className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#a9b0b6]">{stat.change}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ReferralOverview
