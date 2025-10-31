import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Coins, Disc } from 'lucide-react'

const SpinStats = ({ spinsLeft, totalSpins, totalEarned }) => {
  const stats = [
    {
      label: 'Spins Left',
      value: spinsLeft,
      icon: Disc,
      color: 'from-[#00FFB3] to-[#00CC8E]'
    },
    {
      label: 'Total Spins',
      value: totalSpins,
      icon: Sparkles,
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    {
      label: 'Total Earned',
      value: `${totalEarned} USDT`,
      icon: Coins,
      color: 'from-[#FFD700] to-[#FFA500]'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="relative space-y-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ x: 5 }}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="relative flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-[#a9b0b6]">{stat.label}</p>
                  <p className={`text-xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>{stat.value}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default SpinStats
