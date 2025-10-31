import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, Users, Target } from 'lucide-react'

const StatsCards = () => {
  const stats = [
    {
      title: 'Total Investment',
      value: '₹75,000',
      valueUSDT: '903.61 USDT',
      change: '+12.5%',
      changeType: 'increase',
      icon: Wallet,
      color: 'from-[#00FFB3] to-[#00CC8E]'
    },
    {
      title: 'Daily ROI',
      value: '₹1,500',
      valueUSDT: '18.07 USDT',
      change: '+2%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    {
      title: 'Referral Earnings',
      value: '₹8,420',
      valueUSDT: '101.50 USDT',
      change: '+8.3%',
      changeType: 'increase',
      icon: Users,
      color: 'from-[#FF6B9D] to-[#C44569]'
    },
    {
      title: 'Active Plans',
      value: '3',
      valueUSDT: 'Premium Tier',
      change: '2 Plans',
      changeType: 'neutral',
      icon: Target,
      color: 'from-[#FFD700] to-[#FFA500]'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 overflow-hidden group cursor-pointer"
          >
            {/* Animated Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
            
            {/* Floating Icon Background */}
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -right-4 -top-4 opacity-5"
            >
              <Icon size={80} />
            </motion.div>

            <div className="relative">
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-4 shadow-lg`}>
                <Icon size={24} className="text-white" />
              </div>

              {/* Title */}
              <h3 className="text-sm text-[#a9b0b6] mb-2">{stat.title}</h3>

              {/* Value */}
              <div className="mb-1">
                <p className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </p>
                <p className="text-xs text-[#a9b0b6] mt-1">{stat.valueUSDT}</p>
              </div>

              {/* Change Indicator */}
              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                stat.changeType === 'increase' 
                  ? 'bg-green-400/10 text-green-400 border border-green-400/20' 
                  : 'bg-blue-400/10 text-blue-400 border border-blue-400/20'
              }`}>
                {stat.changeType === 'increase' && (
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                {stat.change}
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default StatsCards
