import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Wallet, ArrowUpRight, Users, Zap } from 'lucide-react'

const QuickActions = () => {
  const navigate = useNavigate()

  const actions = [
    {
      title: 'Deposit',
      description: 'Add funds to invest',
      icon: Wallet,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      path: '/dashboard/deposit'
    },
    {
      title: 'Withdraw',
      description: 'Cash out earnings',
      icon: ArrowUpRight,
      color: 'from-[#1E90FF] to-[#1565C0]',
      path: '/dashboard/withdraw'
    },
    {
      title: 'Refer & Earn',
      description: 'Invite friends',
      icon: Users,
      color: 'from-[#FF6B9D] to-[#C44569]',
      path: '/dashboard/referral'
    },
    {
      title: 'Spin & Win',
      description: 'Try your luck',
      icon: Zap,
      color: 'from-[#FFD700] to-[#FFA500]',
      path: '/dashboard/spin'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 h-full">
      <h2 className="text-xl font-semibold text-[#E0E0E0] mb-4">Quick Actions</h2>
      
      <div className="space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon
          
          return (
            <motion.button
              key={action.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(action.path)}
              className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
            >
              <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} shadow-lg group-hover:shadow-xl transition-shadow`}>
                <Icon size={24} className="text-white" />
              </div>
              
              <div className="flex-1 text-left">
                <h3 className="text-sm font-semibold text-[#E0E0E0] group-hover:text-[#00FFB3] transition-colors">
                  {action.title}
                </h3>
                <p className="text-xs text-[#a9b0b6]">{action.description}</p>
              </div>

              <svg 
                className="w-5 h-5 text-[#a9b0b6] group-hover:text-[#00FFB3] group-hover:translate-x-1 transition-all" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          )
        })}
      </div>

      {/* Promotional Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#00FFB3]/20 to-[#1E90FF]/10 border border-[#00FFB3]/20"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#00FFB3]/20">
            <Zap size={20} className="text-[#00FFB3]" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-[#E0E0E0] mb-1">
              Bonus Alert! 🎉
            </h4>
            <p className="text-xs text-[#a9b0b6] mb-2">
              Deposit ₹25,000+ and get 5% instant bonus
            </p>
            <button 
              onClick={() => navigate('/dashboard/deposit')}
              className="text-xs font-semibold text-[#00FFB3] hover:underline"
            >
              Claim Now →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default QuickActions
