import React from 'react'
import { motion } from 'framer-motion'
import { Info, Gift, Users, TrendingUp, Zap } from 'lucide-react'

const ReferralInfoCard = () => {
  const benefits = [
    {
      icon: Gift,
      title: 'Unlimited Earnings',
      description: 'Earn commission on every deposit your referrals make, with no cap on earnings.'
    },
    {
      icon: Users,
      title: 'Multi-Level System',
      description: 'Benefit from 4 different commission levels based on investment plans.'
    },
    {
      icon: TrendingUp,
      title: 'Instant Payouts',
      description: 'Commission is credited instantly to your bonus wallet after referral deposits.'
    },
    {
      icon: Zap,
      title: 'Easy Tracking',
      description: 'Monitor all your referrals, earnings, and activity in real-time from your dashboard.'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#00FFB3]/10 opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
            <Info size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">How Referral Bonuses Work</h2>
            <p className="text-sm text-[#a9b0b6]">Everything you need to know about earning referral rewards</p>
          </div>
        </div>

        {/* Main Info */}
        <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 border border-[#00FFB3]/20">
          <h3 className="text-lg font-bold text-[#E0E0E0] mb-3">Earn Commission on Every Referral</h3>
          <p className="text-[#cfd3d6] leading-relaxed mb-4">
            Share your unique referral link with friends and family. When they sign up and make their first deposit, 
            you'll automatically earn a commission based on their chosen investment plan. The higher their plan, 
            the more you earn!
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-bold bg-gradient-to-r from-[#FF6B9D] to-[#C44569] bg-clip-text text-transparent">10%</p>
              <p className="text-xs text-[#a9b0b6] mt-1">Elite Plan</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FFA500] bg-clip-text text-transparent">5%</p>
              <p className="text-xs text-[#a9b0b6] mt-1">Premium Plan</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-bold bg-gradient-to-r from-[#1E90FF] to-[#1565C0] bg-clip-text text-transparent">2%</p>
              <p className="text-xs text-[#a9b0b6] mt-1">Standard Plan</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-bold bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] bg-clip-text text-transparent">1%</p>
              <p className="text-xs text-[#a9b0b6] mt-1">Basic Plan</p>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] group-hover:scale-110 transition-transform">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-[#E0E0E0] mb-1">{benefit.title}</h4>
                    <p className="text-xs text-[#a9b0b6] leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Important Notes */}
        <div className="mt-6 p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5">
          <div className="flex gap-3">
            <Info size={18} className="text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-[#cfd3d6] leading-relaxed">
              <p className="font-semibold text-[#E0E0E0] mb-2">Important Notes:</p>
              <ul className="space-y-1 text-xs list-disc list-inside">
                <li>Commission is credited to your <span className="text-[#00FFB3] font-semibold">Bonus Wallet</span> instantly</li>
                <li>You can withdraw bonus earnings anytime (minimum ₹500)</li>
                <li>Referrals must complete KYC and make their first deposit to qualify</li>
                <li>Commission is calculated on the deposit amount, not the plan value</li>
                <li>Track all your referral activity in the history section below</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReferralInfoCard
