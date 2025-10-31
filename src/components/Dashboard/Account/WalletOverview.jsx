import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, Gift, DollarSign, ArrowUpRight } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

const WalletOverview = () => {
  const wallets = [
    {
      name: 'Main Wallet',
      balance: 45250.50,
      change: '+12.5%',
      icon: Wallet,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      sparklineData: [30, 40, 35, 50, 49, 60, 70, 91, 125, 150, 180, 200]
    },
    {
      name: 'Bonus Wallet',
      balance: 8420.75,
      change: '+8.2%',
      icon: Gift,
      color: 'from-[#FFD700] to-[#FFA500]',
      sparklineData: [10, 20, 15, 30, 35, 40, 50, 60, 70, 80, 85, 90]
    },
    {
      name: 'Total ROI',
      balance: 32180.25,
      change: '+24.5%',
      icon: TrendingUp,
      color: 'from-[#1E90FF] to-[#1565C0]',
      sparklineData: [50, 60, 70, 80, 90, 100, 120, 140, 160, 180, 200, 220]
    },
    {
      name: 'Total Value',
      balance: 85851.50,
      change: '+15.8%',
      icon: DollarSign,
      color: 'from-[#FF6B9D] to-[#C44569]',
      sparklineData: [100, 120, 110, 140, 150, 170, 190, 210, 240, 270, 300, 320]
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#1E90FF] to-[#1565C0]">
            <Wallet size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Wallet Overview</h2>
            <p className="text-sm text-[#a9b0b6]">Your financial summary</p>
          </div>
        </div>

        {/* Wallet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {wallets.map((wallet, index) => {
            const Icon = wallet.icon
            return (
              <motion.div
                key={wallet.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 relative overflow-hidden group cursor-pointer"
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${wallet.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                
                <div className="relative">
                  {/* Icon & Change */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${wallet.color} shadow-lg`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
                      <ArrowUpRight size={14} />
                      {wallet.change}
                    </div>
                  </div>

                  {/* Name */}
                  <h3 className="text-sm text-[#a9b0b6] mb-2">{wallet.name}</h3>

                  {/* Balance */}
                  <p className={`text-2xl font-bold bg-gradient-to-r ${wallet.color} bg-clip-text text-transparent mb-3`}>
                    ₹{wallet.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </p>

                  {/* Sparkline */}
                  <div className="h-12 -mx-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={wallet.sparklineData.map(value => ({ value }))}>
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={wallet.color.includes('00FFB3') ? '#00FFB3' : 
                                 wallet.color.includes('FFD700') ? '#FFD700' :
                                 wallet.color.includes('1E90FF') ? '#1E90FF' : '#FF6B9D'}
                          strokeWidth={2}
                          dot={false}
                          animationDuration={1000}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-[#a9b0b6] mb-1">Today's Earnings</p>
            <p className="text-lg font-bold text-[#00FFB3]">₹1,250</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-[#a9b0b6] mb-1">This Month</p>
            <p className="text-lg font-bold text-[#1E90FF]">₹38,450</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-[#a9b0b6] mb-1">Growth Rate</p>
            <p className="text-lg font-bold text-[#FFD700]">+24.5%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletOverview
