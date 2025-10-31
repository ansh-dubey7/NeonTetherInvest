import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDownToLine, ArrowUpRight, RefreshCw, Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const WalletActions = () => {
  const navigate = useNavigate()

  const actions = [
    {
      name: 'Deposit',
      description: 'Add funds to wallet',
      icon: ArrowDownToLine,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      path: '/dashboard/deposit',
      glow: 'shadow-[0_0_30px_rgba(0,255,179,0.3)]'
    },
    {
      name: 'Withdraw',
      description: 'Cash out earnings',
      icon: ArrowUpRight,
      color: 'from-[#FF6B9D] to-[#C44569]',
      path: '/dashboard/withdraw',
      glow: 'shadow-[0_0_30px_rgba(255,107,157,0.3)]'
    }
  ]

  const quickActions = [
    {
      name: 'Transfer',
      icon: Send,
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    {
      name: 'Refresh',
      icon: RefreshCw,
      color: 'from-[#FFD700] to-[#FFA500]'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden h-full">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent opacity-50" />
      
      <div className="relative h-full flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Quick Actions</h2>
          <p className="text-sm text-[#a9b0b6]">Manage your funds</p>
        </div>

        {/* Main Actions */}
        <div className="space-y-4 mb-6">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.button
                key={action.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(action.path)}
                className={`w-full rounded-2xl bg-gradient-to-r ${action.color} p-5 ${action.glow} hover:${action.glow.replace('0.3', '0.6')} transition-all group relative overflow-hidden`}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-white mb-0.5">{action.name}</h3>
                      <p className="text-sm text-white/80">{action.description}</p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Icon size={20} className="text-white/60" />
                  </motion.div>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-auto">
          <p className="text-xs text-[#a9b0b6] mb-3">More Actions</p>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <motion.button
                  key={action.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                >
                  <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${action.color} mb-2 group-hover:scale-110 transition-transform`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <p className="text-sm font-medium text-[#E0E0E0]">{action.name}</p>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-6 p-4 rounded-xl border border-[#00FFB3]/20 bg-[#00FFB3]/5">
          <p className="text-xs text-[#cfd3d6] leading-relaxed">
            <span className="text-[#00FFB3] font-semibold">Tip:</span> Keep your main wallet funded for continuous ROI generation. Withdraw bonus earnings anytime!
          </p>
        </div>
      </div>
    </div>
  )
}

export default WalletActions
