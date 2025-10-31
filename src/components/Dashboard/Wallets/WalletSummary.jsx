import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, Gift, TrendingUp, DollarSign, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

const WalletSummary = () => {
  const [showBalances, setShowBalances] = useState(true)

  const wallets = [
    {
      name: 'Main Wallet',
      balance: 45250.50,
      icon: Wallet,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      bgColor: 'bg-[#00FFB3]/10',
      borderColor: 'border-[#00FFB3]/20',
      description: 'Available for withdrawal'
    },
    {
      name: 'Bonus Wallet',
      balance: 8420.75,
      icon: Gift,
      color: 'from-[#FFD700] to-[#FFA500]',
      bgColor: 'bg-[#FFD700]/10',
      borderColor: 'border-[#FFD700]/20',
      description: 'Referral & rewards'
    },
    {
      name: 'Total ROI Earned',
      balance: 32180.25,
      icon: TrendingUp,
      color: 'from-[#1E90FF] to-[#1565C0]',
      bgColor: 'bg-[#1E90FF]/10',
      borderColor: 'border-[#1E90FF]/20',
      description: 'Lifetime earnings'
    },
    {
      name: 'Total Balance',
      balance: 53671.25,
      icon: DollarSign,
      color: 'from-[#FF6B9D] to-[#C44569]',
      bgColor: 'bg-[#FF6B9D]/10',
      borderColor: 'border-[#FF6B9D]/20',
      description: 'Main + Bonus'
    }
  ]

  const formatBalance = (amount) => {
    if (!showBalances) return '••••••'
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
              <Wallet size={20} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Wallet Summary</h2>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowBalances(!showBalances)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            {showBalances ? (
              <Eye size={18} className="text-[#a9b0b6]" />
            ) : (
              <EyeOff size={18} className="text-[#a9b0b6]" />
            )}
          </motion.button>
        </div>

        {/* Wallet Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {wallets.map((wallet, index) => {
            const Icon = wallet.icon
            return (
              <motion.div
                key={wallet.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`rounded-2xl border ${wallet.borderColor} ${wallet.bgColor} p-5 relative overflow-hidden group cursor-pointer`}
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${wallet.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${wallet.color} shadow-lg`}>
                      <Icon size={22} className="text-white" />
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${wallet.bgColor} ${wallet.borderColor} border`}>
                      <span className={`bg-gradient-to-r ${wallet.color} bg-clip-text text-transparent`}>
                        Active
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-sm text-[#a9b0b6] mb-2">{wallet.name}</h3>
                  
                  <p className={`text-3xl font-bold bg-gradient-to-r ${wallet.color} bg-clip-text text-transparent mb-2`}>
                    {formatBalance(wallet.balance)}
                  </p>
                  
                  <p className="text-xs text-[#a9b0b6]">{wallet.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-[#a9b0b6] mb-1">Today's ROI</p>
            <p className="text-lg font-bold text-[#00FFB3]">₹1,250</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-[#a9b0b6] mb-1">This Month</p>
            <p className="text-lg font-bold text-[#1E90FF]">₹38,450</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-[#a9b0b6] mb-1">Growth</p>
            <p className="text-lg font-bold text-[#FFD700]">+24.5%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletSummary
