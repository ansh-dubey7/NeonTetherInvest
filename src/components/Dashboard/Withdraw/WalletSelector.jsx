import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, Gift } from 'lucide-react'

const WalletSelector = ({ selectedWallet, onWalletChange, mainBalance, bonusBalance }) => {
  const wallets = [
    {
      id: 'main',
      name: 'Main Wallet',
      balance: mainBalance,
      icon: Wallet,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      description: 'Your primary balance'
    },
    {
      id: 'bonus',
      name: 'Bonus Wallet',
      balance: bonusBalance,
      icon: Gift,
      color: 'from-[#FFD700] to-[#FFA500]',
      description: 'Referral & rewards'
    }
  ]

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-[#E0E0E0] mb-3">
        Select Wallet
      </label>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {wallets.map((wallet) => {
          const Icon = wallet.icon
          const isSelected = selectedWallet === wallet.id
          
          return (
            <motion.button
              key={wallet.id}
              onClick={() => onWalletChange(wallet.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative rounded-xl p-4 border transition-all ${
                isSelected
                  ? 'border-[#00FFB3]/40 bg-[#00FFB3]/10 ring-2 ring-[#00FFB3]/20'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              {isSelected && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/20 to-transparent rounded-xl" />
              )}
              
              <div className="relative flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${wallet.color} shadow-lg`}>
                  <Icon size={20} className="text-white" />
                </div>
                
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-[#E0E0E0]">
                      {wallet.name}
                    </h3>
                    {isSelected && (
                      <div className="w-2 h-2 rounded-full bg-[#00FFB3] animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-[#a9b0b6] mb-2">{wallet.description}</p>
                  <p className={`text-lg font-bold bg-gradient-to-r ${wallet.color} bg-clip-text text-transparent`}>
                    ₹{wallet.balance.toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default WalletSelector
