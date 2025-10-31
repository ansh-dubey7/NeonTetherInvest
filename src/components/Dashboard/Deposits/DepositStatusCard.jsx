import React from 'react'
import { motion } from 'framer-motion'
import { Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react'

const DepositStatusCard = () => {
  const stats = [
    {
      label: 'Pending',
      value: '2',
      amount: '₹35,000',
      icon: Clock,
      color: 'from-yellow-400 to-yellow-500',
      bgColor: 'bg-yellow-400/10',
      borderColor: 'border-yellow-400/20',
      textColor: 'text-yellow-400'
    },
    {
      label: 'Approved',
      value: '12',
      amount: '₹1,85,000',
      icon: CheckCircle,
      color: 'from-green-400 to-green-500',
      bgColor: 'bg-green-400/10',
      borderColor: 'border-green-400/20',
      textColor: 'text-green-400'
    },
    {
      label: 'Rejected',
      value: '1',
      amount: '₹5,000',
      icon: XCircle,
      color: 'from-red-400 to-red-500',
      bgColor: 'bg-red-400/10',
      borderColor: 'border-red-400/20',
      textColor: 'text-red-400'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden h-full"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#FFA500]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent opacity-50" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#FFA500] shadow-[0_0_20px_rgba(255,215,0,0.4)]">
            <TrendingUp size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Deposit Status</h2>
            <p className="text-xs text-[#a9b0b6]">Overview of all deposits</p>
          </div>
        </div>

      {/* Stats Cards */}
      <div className="space-y-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className={`rounded-2xl border ${stat.borderColor} ${stat.bgColor} p-4 cursor-pointer group`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-[#E0E0E0]">{stat.label}</span>
                </div>
                <span className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</span>
              </div>
              <div className="pl-11">
                <p className="text-xs text-[#a9b0b6]">Total Amount</p>
                <p className={`text-lg font-semibold ${stat.textColor}`}>{stat.amount}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#a9b0b6]">Total Deposits</span>
            <span className="text-sm font-semibold text-[#E0E0E0]">15</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#a9b0b6]">Total Value</span>
            <span className="text-lg font-bold text-[#00FFB3]">₹2,25,000</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#a9b0b6]">Success Rate</span>
            <span className="text-sm font-semibold text-green-400">93.3%</span>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="mt-6 rounded-xl border border-[#00FFB3]/20 bg-[#00FFB3]/5 p-4">
        <p className="text-xs text-[#cfd3d6] leading-relaxed">
          <span className="text-[#00FFB3] font-semibold">Tip:</span> Deposits are usually approved within 10-30 minutes after network confirmation. Contact support if delayed.
        </p>
      </div>
      </div>
    </motion.div>
  )
}

export default DepositStatusCard
