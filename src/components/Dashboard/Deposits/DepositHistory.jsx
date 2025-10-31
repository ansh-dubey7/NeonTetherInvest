import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, CheckCircle, XCircle, Filter, ExternalLink, Copy } from 'lucide-react'

const DepositHistory = () => {
  const [filterStatus, setFilterStatus] = useState('all')
  const [copiedTxid, setCopiedTxid] = useState(null)

  const deposits = [
    {
      id: 1,
      date: '2024-10-30',
      time: '14:30',
      amount: '₹30,000',
      amountUSDT: '361.45 USDT',
      txid: '0x7a8b9c...def123',
      fullTxid: '0x7a8b9cdef123456789abcdef123456789abcdef123',
      network: 'TRC20',
      plan: 'Premium Plan',
      roi: '2%',
      status: 'pending'
    },
    {
      id: 2,
      date: '2024-10-28',
      time: '10:15',
      amount: '₹25,000',
      amountUSDT: '301.20 USDT',
      txid: '0x4e5f6g...hij456',
      fullTxid: '0x4e5f6ghij456789abcdef123456789abcdef456',
      network: 'BEP20',
      plan: 'Standard Plan',
      roi: '1.5%',
      status: 'approved'
    },
    {
      id: 3,
      date: '2024-10-25',
      time: '16:45',
      amount: '₹50,000',
      amountUSDT: '602.41 USDT',
      txid: '0x1a2b3c...klm789',
      fullTxid: '0x1a2b3cklm789abcdef123456789abcdef789',
      network: 'TRC20',
      plan: 'Elite Plan',
      roi: '2.5%',
      status: 'approved'
    },
    {
      id: 4,
      date: '2024-10-20',
      time: '09:20',
      amount: '₹5,000',
      amountUSDT: '60.24 USDT',
      txid: '0x9d8e7f...nop012',
      fullTxid: '0x9d8e7fnop012abcdef123456789abcdef012',
      network: 'TRC20',
      plan: 'Basic Plan',
      roi: '1%',
      status: 'rejected'
    },
    {
      id: 5,
      date: '2024-10-18',
      time: '11:30',
      amount: '₹20,000',
      amountUSDT: '240.96 USDT',
      txid: '0x6c5d4e...qrs345',
      fullTxid: '0x6c5d4eqrs345abcdef123456789abcdef345',
      network: 'BEP20',
      plan: 'Standard Plan',
      roi: '1.5%',
      status: 'approved'
    }
  ]

  const getStatusConfig = (status) => {
    switch (status) {
      case 'approved':
        return {
          label: 'Approved',
          icon: CheckCircle,
          color: 'text-green-400',
          bg: 'bg-green-400/10',
          border: 'border-green-400/20'
        }
      case 'pending':
        return {
          label: 'Pending',
          icon: Clock,
          color: 'text-yellow-400',
          bg: 'bg-yellow-400/10',
          border: 'border-yellow-400/20'
        }
      case 'rejected':
        return {
          label: 'Rejected',
          icon: XCircle,
          color: 'text-red-400',
          bg: 'bg-red-400/10',
          border: 'border-red-400/20'
        }
      default:
        return {
          label: status,
          icon: Clock,
          color: 'text-gray-400',
          bg: 'bg-gray-400/10',
          border: 'border-gray-400/20'
        }
    }
  }

  const filteredDeposits = deposits.filter(
    deposit => filterStatus === 'all' || deposit.status === filterStatus
  )

  const handleCopyTxid = (txid, fullTxid) => {
    navigator.clipboard.writeText(fullTxid)
    setCopiedTxid(txid)
    setTimeout(() => setCopiedTxid(null), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/5 to-[#1E90FF]/5 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FFB3] via-[#1E90FF] to-[#00FFB3] opacity-30" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#E0E0E0] mb-1">Deposit History</h2>
            <p className="text-sm text-[#a9b0b6]">{filteredDeposits.length} total deposits</p>
          </div>

        {/* Filter */}
        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="appearance-none pl-10 pr-8 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
          >
            <option value="all" className="bg-[#0A0F1E]">All Status</option>
            <option value="approved" className="bg-[#0A0F1E]">Approved</option>
            <option value="pending" className="bg-[#0A0F1E]">Pending</option>
            <option value="rejected" className="bg-[#0A0F1E]">Rejected</option>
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
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">TXID</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Network</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Plan</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredDeposits.map((deposit, index) => {
                const statusConfig = getStatusConfig(deposit.status)
                const StatusIcon = statusConfig.icon

                return (
                  <motion.tr
                    key={deposit.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-[#E0E0E0]">{deposit.date}</div>
                      <div className="text-xs text-[#a9b0b6]">{deposit.time}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-[#00FFB3]">{deposit.amount}</div>
                      <div className="text-xs text-[#a9b0b6]">{deposit.amountUSDT}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[#a9b0b6] font-mono">{deposit.txid}</span>
                        <button
                          onClick={() => handleCopyTxid(deposit.txid, deposit.fullTxid)}
                          className="p-1 rounded hover:bg-white/10 transition-colors"
                        >
                          {copiedTxid === deposit.txid ? (
                            <CheckCircle size={14} className="text-[#00FFB3]" />
                          ) : (
                            <Copy size={14} className="text-[#a9b0b6]" />
                          )}
                        </button>
                        <a
                          href={`https://tronscan.org/#/transaction/${deposit.fullTxid}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded hover:bg-white/10 transition-colors"
                        >
                          <ExternalLink size={14} className="text-[#a9b0b6] hover:text-[#00FFB3]" />
                        </a>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 rounded-lg bg-white/5 text-xs text-[#E0E0E0] font-medium">
                        {deposit.network}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-[#E0E0E0]">{deposit.plan}</div>
                      <div className="text-xs text-[#a9b0b6]">{deposit.roi} Daily</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color} border`}>
                        <StatusIcon size={14} />
                        {statusConfig.label}
                      </span>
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
        {filteredDeposits.map((deposit, index) => {
          const statusConfig = getStatusConfig(deposit.status)
          const StatusIcon = statusConfig.icon

          return (
            <motion.div
              key={deposit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-[#a9b0b6] mb-1">{deposit.date} • {deposit.time}</p>
                  <p className="text-xl font-semibold text-[#00FFB3]">{deposit.amount}</p>
                  <p className="text-xs text-[#a9b0b6]">{deposit.amountUSDT}</p>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color} border`}>
                  <StatusIcon size={14} />
                  {statusConfig.label}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#a9b0b6]">Plan:</span>
                  <span className="text-[#E0E0E0] font-medium">{deposit.plan} ({deposit.roi})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a9b0b6]">Network:</span>
                  <span className="text-[#E0E0E0]">{deposit.network}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#a9b0b6]">TXID:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#E0E0E0] font-mono text-xs">{deposit.txid}</span>
                    <button
                      onClick={() => handleCopyTxid(deposit.txid, deposit.fullTxid)}
                      className="p-1 rounded hover:bg-white/10"
                    >
                      {copiedTxid === deposit.txid ? (
                        <CheckCircle size={14} className="text-[#00FFB3]" />
                      ) : (
                        <Copy size={14} className="text-[#a9b0b6]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {filteredDeposits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#a9b0b6]">No deposits found</p>
        </div>
      )}
      </div>
    </motion.div>
  )
}

export default DepositHistory
