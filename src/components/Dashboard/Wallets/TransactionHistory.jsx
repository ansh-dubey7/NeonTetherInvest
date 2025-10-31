import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { History, Filter, ArrowDownToLine, ArrowUpRight, Gift, TrendingUp, ExternalLink } from 'lucide-react'

const TransactionHistory = () => {
  const [filterType, setFilterType] = useState('all')

  // Mock transaction data
  const transactions = [
    {
      id: 1,
      type: 'deposit',
      amount: 50000,
      status: 'completed',
      date: '2024-10-29',
      time: '14:30',
      txid: 'TXN123456789',
      description: 'Bank deposit to Main Wallet'
    },
    {
      id: 2,
      type: 'roi',
      amount: 1250,
      status: 'completed',
      date: '2024-10-29',
      time: '00:00',
      txid: 'ROI987654321',
      description: 'Daily ROI credit'
    },
    {
      id: 3,
      type: 'withdrawal',
      amount: 15000,
      status: 'pending',
      date: '2024-10-28',
      time: '18:45',
      txid: 'WTH456789123',
      description: 'Withdrawal to Bank Account'
    },
    {
      id: 4,
      type: 'bonus',
      amount: 2500,
      status: 'completed',
      date: '2024-10-28',
      time: '16:20',
      txid: 'BNS789123456',
      description: 'Referral commission - Level 1'
    },
    {
      id: 5,
      type: 'roi',
      amount: 1250,
      status: 'completed',
      date: '2024-10-28',
      time: '00:00',
      txid: 'ROI321654987',
      description: 'Daily ROI credit'
    },
    {
      id: 6,
      type: 'deposit',
      amount: 25000,
      status: 'completed',
      date: '2024-10-27',
      time: '11:15',
      txid: 'TXN987123456',
      description: 'USDT deposit to Main Wallet'
    },
    {
      id: 7,
      type: 'withdrawal',
      amount: 10000,
      status: 'completed',
      date: '2024-10-26',
      time: '09:30',
      txid: 'WTH789456123',
      description: 'Withdrawal to USDT Wallet'
    },
    {
      id: 8,
      type: 'bonus',
      amount: 1500,
      status: 'completed',
      date: '2024-10-25',
      time: '14:50',
      txid: 'BNS456123789',
      description: 'Referral commission - Level 2'
    }
  ]

  const getTypeConfig = (type) => {
    switch (type) {
      case 'deposit':
        return {
          label: 'Deposit',
          icon: ArrowDownToLine,
          color: 'text-[#00FFB3]',
          bg: 'bg-[#00FFB3]/10',
          border: 'border-[#00FFB3]/20'
        }
      case 'withdrawal':
        return {
          label: 'Withdrawal',
          icon: ArrowUpRight,
          color: 'text-[#FF6B9D]',
          bg: 'bg-[#FF6B9D]/10',
          border: 'border-[#FF6B9D]/20'
        }
      case 'roi':
        return {
          label: 'ROI',
          icon: TrendingUp,
          color: 'text-[#1E90FF]',
          bg: 'bg-[#1E90FF]/10',
          border: 'border-[#1E90FF]/20'
        }
      case 'bonus':
        return {
          label: 'Bonus',
          icon: Gift,
          color: 'text-[#FFD700]',
          bg: 'bg-[#FFD700]/10',
          border: 'border-[#FFD700]/20'
        }
      default:
        return {
          label: type,
          icon: History,
          color: 'text-gray-400',
          bg: 'bg-gray-400/10',
          border: 'border-gray-400/20'
        }
    }
  }

  const getStatusConfig = (status) => {
    switch (status) {
      case 'completed':
        return {
          label: 'Completed',
          color: 'text-green-400',
          bg: 'bg-green-400/10',
          border: 'border-green-400/20'
        }
      case 'pending':
        return {
          label: 'Pending',
          color: 'text-yellow-400',
          bg: 'bg-yellow-400/10',
          border: 'border-yellow-400/20'
        }
      case 'failed':
        return {
          label: 'Failed',
          color: 'text-red-400',
          bg: 'bg-red-400/10',
          border: 'border-red-400/20'
        }
      default:
        return {
          label: status,
          color: 'text-gray-400',
          bg: 'bg-gray-400/10',
          border: 'border-gray-400/20'
        }
    }
  }

  const filteredTransactions = transactions.filter(
    tx => filterType === 'all' || tx.type === filterType
  )

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/5 to-[#1E90FF]/5 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FFB3] via-[#1E90FF] to-[#00FFB3] opacity-30" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
              <History size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Transaction History</h2>
              <p className="text-sm text-[#a9b0b6]">{filteredTransactions.length} transactions</p>
            </div>
          </div>

          {/* Filter */}
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none pl-10 pr-8 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
            >
              <option value="all" className="bg-[#0A0F1E]">All Transactions</option>
              <option value="deposit" className="bg-[#0A0F1E]">Deposits</option>
              <option value="withdrawal" className="bg-[#0A0F1E]">Withdrawals</option>
              <option value="roi" className="bg-[#0A0F1E]">ROI</option>
              <option value="bonus" className="bg-[#0A0F1E]">Bonus</option>
            </select>
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a9b0b6] pointer-events-none" />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Date & Time</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Description</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">TXID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredTransactions.map((transaction, index) => {
                  const typeConfig = getTypeConfig(transaction.type)
                  const statusConfig = getStatusConfig(transaction.status)
                  const TypeIcon = typeConfig.icon

                  return (
                    <motion.tr
                      key={transaction.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-[#E0E0E0]">{transaction.date}</div>
                        <div className="text-xs text-[#a9b0b6]">{transaction.time}</div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${typeConfig.bg} ${typeConfig.border} ${typeConfig.color} border`}>
                          <TypeIcon size={14} />
                          {typeConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm text-[#E0E0E0]">{transaction.description}</p>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <p className={`text-sm font-bold ${typeConfig.color}`}>
                          {transaction.type === 'withdrawal' ? '-' : '+'}₹{transaction.amount.toLocaleString()}
                        </p>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color} border`}>
                          {statusConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#a9b0b6] font-mono">{transaction.txid}</span>
                          <button className="p-1 rounded hover:bg-white/10 transition-colors">
                            <ExternalLink size={14} className="text-[#a9b0b6] hover:text-[#00FFB3]" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {filteredTransactions.map((transaction, index) => {
            const typeConfig = getTypeConfig(transaction.type)
            const statusConfig = getStatusConfig(transaction.status)
            const TypeIcon = typeConfig.icon

            return (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${typeConfig.bg}`}>
                      <TypeIcon size={20} className={typeConfig.color} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#E0E0E0]">{typeConfig.label}</p>
                      <p className="text-xs text-[#a9b0b6]">{transaction.date} • {transaction.time}</p>
                    </div>
                  </div>
                  <p className={`text-lg font-bold ${typeConfig.color}`}>
                    {transaction.type === 'withdrawal' ? '-' : '+'}₹{transaction.amount.toLocaleString()}
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <p className="text-[#E0E0E0]">{transaction.description}</p>
                  <div className="flex justify-between items-center pt-2 border-t border-white/10">
                    <span className="text-[#a9b0b6] text-xs font-mono">{transaction.txid}</span>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color} border`}>
                      {statusConfig.label}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#a9b0b6]">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TransactionHistory
