import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, ArrowDownToLine, UserCircle, ArrowRight } from 'lucide-react'

const SupportOverview = () => {
  const helpCards = [
    {
      title: 'Recharge Help',
      description: 'Issues with deposits and adding funds',
      icon: Wallet,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      bgColor: 'bg-[#00FFB3]/10',
      borderColor: 'border-[#00FFB3]/20'
    },
    {
      title: 'Withdrawal Help',
      description: 'Assistance with withdrawing your earnings',
      icon: ArrowDownToLine,
      color: 'from-[#1E90FF] to-[#1565C0]',
      bgColor: 'bg-[#1E90FF]/10',
      borderColor: 'border-[#1E90FF]/20'
    },
    {
      title: 'Account Help',
      description: 'Profile, security, and account settings',
      icon: UserCircle,
      color: 'from-[#FF6B9D] to-[#C44569]',
      bgColor: 'bg-[#FF6B9D]/10',
      borderColor: 'border-[#FF6B9D]/20'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {helpCards.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`rounded-2xl border ${card.borderColor} ${card.bgColor} backdrop-blur-xl p-6 relative overflow-hidden group cursor-pointer`}
          >
            {/* Hover Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
            
            <div className="relative">
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${card.color} shadow-lg mb-4`}>
                <Icon size={24} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-[#E0E0E0] mb-2">{card.title}</h3>
              <p className="text-sm text-[#a9b0b6] mb-4">{card.description}</p>

              {/* Button */}
              <motion.button
                whileHover={{ x: 5 }}
                className={`flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${card.color} bg-clip-text text-transparent group-hover:opacity-100 opacity-80 transition-opacity`}
              >
                Get Help
                <ArrowRight size={16} className={`bg-gradient-to-r ${card.color} bg-clip-text text-transparent`} />
              </motion.button>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default SupportOverview
