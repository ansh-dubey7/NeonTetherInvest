import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Clock, CheckCircle } from 'lucide-react'

const ActivePlans = () => {
  const plans = [
    {
      name: 'Premium Plan',
      amount: '₹30,000',
      roi: '2%',
      dailyEarning: '₹600',
      daysActive: 15,
      totalDays: 365,
      status: 'active',
      color: 'from-[#FFD700] to-[#FFA500]'
    },
    {
      name: 'Standard Plan',
      amount: '₹25,000',
      roi: '1.5%',
      dailyEarning: '₹375',
      daysActive: 28,
      totalDays: 365,
      status: 'active',
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    {
      name: 'Elite Plan',
      amount: '₹20,000',
      roi: '2.5%',
      dailyEarning: '₹500',
      daysActive: 45,
      totalDays: 365,
      status: 'active',
      color: 'from-[#FF6B9D] to-[#C44569]'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Active Plans</h2>
          <p className="text-sm text-[#a9b0b6]">{plans.length} investments running</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-400/10 border border-green-400/20">
          <CheckCircle size={14} className="text-green-400" />
          <span className="text-xs font-semibold text-green-400">All Active</span>
        </div>
      </div>

      <div className="space-y-4">
        {plans.map((plan, index) => {
          const progress = (plan.daysActive / plan.totalDays) * 100

          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-all cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#E0E0E0] mb-1">{plan.name}</h3>
                  <p className="text-xs text-[#a9b0b6]">Investment: {plan.amount}</p>
                </div>
                <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${plan.color} text-white text-xs font-semibold`}>
                  {plan.roi} Daily
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="rounded-lg bg-white/5 p-2 border border-white/10">
                  <p className="text-xs text-[#a9b0b6] mb-0.5">Daily Earning</p>
                  <p className="text-sm font-semibold text-[#00FFB3]">{plan.dailyEarning}</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2 border border-white/10">
                  <p className="text-xs text-[#a9b0b6] mb-0.5 flex items-center gap-1">
                    <Clock size={10} />
                    Days Active
                  </p>
                  <p className="text-sm font-semibold text-[#E0E0E0]">{plan.daysActive} / {plan.totalDays}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-[#a9b0b6]">Progress</span>
                  <span className="text-xs font-semibold text-[#E0E0E0]">{progress.toFixed(1)}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className={`h-full bg-gradient-to-r ${plan.color} rounded-full`}
                  />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-6 pt-4 border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#a9b0b6] mb-1">Total Daily ROI</p>
            <p className="text-lg font-bold text-[#00FFB3]">₹1,475</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#a9b0b6] mb-1">Total Invested</p>
            <p className="text-lg font-bold text-[#E0E0E0]">₹75,000</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActivePlans
