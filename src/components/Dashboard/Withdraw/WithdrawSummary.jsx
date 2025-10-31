import React from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react'

const WithdrawSummary = () => {
  const stats = [
    {
      label: 'Available Balance',
      value: '₹53,670',
      subtext: 'Main + Bonus',
      icon: TrendingDown,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      bgColor: 'bg-[#00FFB3]/10',
      borderColor: 'border-[#00FFB3]/20',
      textColor: 'text-[#00FFB3]'
    },
    {
      label: 'Pending Withdrawals',
      value: '₹0',
      subtext: 'In processing',
      icon: Clock,
      color: 'from-yellow-400 to-yellow-500',
      bgColor: 'bg-yellow-400/10',
      borderColor: 'border-yellow-400/20',
      textColor: 'text-yellow-400'
    },
    {
      label: 'Today\'s Withdrawals',
      value: '0 / 1',
      subtext: 'Limit remaining',
      icon: AlertTriangle,
      color: 'from-[#1E90FF] to-[#1565C0]',
      bgColor: 'bg-[#1E90FF]/10',
      borderColor: 'border-[#1E90FF]/20',
      textColor: 'text-[#1E90FF]'
    }
  ]

  const limits = [
    { label: 'Minimum Withdrawal', value: '₹500' },
    { label: 'Maximum Withdrawal', value: '₹50,000' },
    { label: 'Daily Limit', value: '1 Request' },
    { label: 'Processing Time', value: '24-48 Hours' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden h-full"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent opacity-50" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#1E90FF] to-[#1565C0] shadow-[0_0_20px_rgba(30,144,255,0.4)]">
            <TrendingDown size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Withdrawal Info</h2>
            <p className="text-xs text-[#a9b0b6]">Limits & balances</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="space-y-4 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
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
                </div>
                <div className="pl-11">
                  <p className={`text-2xl font-bold ${stat.textColor} mb-1`}>{stat.value}</p>
                  <p className="text-xs text-[#a9b0b6]">{stat.subtext}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Limits Section */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[#E0E0E0] mb-3">Withdrawal Limits</h3>
          <div className="space-y-2">
            {limits.map((limit, index) => (
              <motion.div
                key={limit.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 + 0.4 }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10"
              >
                <span className="text-xs text-[#a9b0b6]">{limit.label}</span>
                <span className="text-sm font-semibold text-[#E0E0E0]">{limit.value}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Important Notice */}
        <div className="rounded-xl border border-[#FF6B9D]/20 bg-[#FF6B9D]/5 p-4">
          <div className="flex gap-2">
            <AlertTriangle size={16} className="text-[#FF6B9D] flex-shrink-0 mt-0.5" />
            <div className="text-xs text-[#cfd3d6] leading-relaxed">
              <p className="font-semibold text-[#E0E0E0] mb-1">Important:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Only 1 withdrawal per day</li>
                <li>Bank transfers: 24-48 hours</li>
                <li>USDT transfers: Instant</li>
                <li>Verify details before submit</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Success Tips */}
        <div className="mt-4 rounded-xl border border-[#00FFB3]/20 bg-[#00FFB3]/5 p-4">
          <div className="flex gap-2">
            <CheckCircle2 size={16} className="text-[#00FFB3] flex-shrink-0 mt-0.5" />
            <div className="text-xs text-[#cfd3d6] leading-relaxed">
              <p className="font-semibold text-[#E0E0E0] mb-1">Pro Tips:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Withdraw during business hours for faster processing</li>
                <li>Double-check account details</li>
                <li>Keep proof of withdrawal</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default WithdrawSummary
