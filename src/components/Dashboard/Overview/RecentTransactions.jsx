import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDownToLine, ArrowUpRight, Gift, TrendingUp, CheckCircle, Clock } from 'lucide-react'

const RecentTransactions = () => {
  const transactions = [
    {
      id: 1,
      type: 'roi',
      title: 'Daily ROI Credit',
      amount: '+₹1,475',
      date: '2 hours ago',
      status: 'completed',
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      id: 2,
      type: 'deposit',
      title: 'Deposit - Premium Plan',
      amount: '+₹30,000',
      date: '1 day ago',
      status: 'completed',
      icon: ArrowDownToLine,
      color: 'text-[#00FFB3]'
    },
    {
      id: 3,
      type: 'referral',
      title: 'Referral Bonus',
      amount: '+₹2,500',
      date: '2 days ago',
      status: 'completed',
      icon: Gift,
      color: 'text-[#FF6B9D]'
    },
    {
      id: 4,
      type: 'withdrawal',
      title: 'Withdrawal Request',
      amount: '-₹15,000',
      date: '3 days ago',
      status: 'pending',
      icon: ArrowUpRight,
      color: 'text-yellow-400'
    },
    {
      id: 5,
      type: 'roi',
      title: 'Daily ROI Credit',
      amount: '+₹1,475',
      date: '3 days ago',
      status: 'completed',
      icon: TrendingUp,
      color: 'text-green-400'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Recent Transactions</h2>
          <p className="text-sm text-[#a9b0b6]">Last 5 activities</p>
        </div>
        <button className="text-xs font-semibold text-[#00FFB3] hover:underline">
          View All →
        </button>
      </div>

      <div className="space-y-3">
        {transactions.map((transaction, index) => {
          const Icon = transaction.icon
          
          return (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5 }}
              className="flex items-center gap-4 p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
            >
              {/* Icon */}
              <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${transaction.color} group-hover:scale-110 transition-transform`}>
                <Icon size={20} />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-[#E0E0E0] truncate">
                  {transaction.title}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-xs text-[#a9b0b6]">{transaction.date}</p>
                  {transaction.status === 'completed' ? (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-400/10 border border-green-400/20">
                      <CheckCircle size={10} className="text-green-400" />
                      <span className="text-xs text-green-400">Done</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-400/10 border border-yellow-400/20">
                      <Clock size={10} className="text-yellow-400" />
                      <span className="text-xs text-yellow-400">Pending</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Amount */}
              <div className="text-right">
                <p className={`text-sm font-bold ${transaction.color}`}>
                  {transaction.amount}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-green-400/5 border border-green-400/20 p-3">
          <p className="text-xs text-[#a9b0b6] mb-1">Total Credits</p>
          <p className="text-lg font-bold text-green-400">+₹35,450</p>
        </div>
        <div className="rounded-lg bg-red-400/5 border border-red-400/20 p-3">
          <p className="text-xs text-[#a9b0b6] mb-1">Total Debits</p>
          <p className="text-lg font-bold text-red-400">-₹15,000</p>
        </div>
      </div>
    </div>
  )
}

export default RecentTransactions
