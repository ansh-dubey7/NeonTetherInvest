import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, CheckCircle, XCircle, Filter, ExternalLink, Copy, Building2, Coins } from 'lucide-react'

const WithdrawHistory = () => {
  const [filterStatus, setFilterStatus] = useState('all')
  const [copiedId, setCopiedId] = useState(null)

  const withdrawals = [
    {
      id: 1,
      date: '2024-10-29',
      time: '18:45',
      amount: '₹15,000',
      fee: '₹300',
      netAmount: '₹14,700',
      method: 'Bank Transfer',
      methodType: 'bank',
      destination: 'HDFC Bank ****6789',
      utr: 'UTR424567890123',
      fullUTR: 'UTR424567890123456789',
      status: 'pending'
    },
    {
      id: 2,
      date: '2024-10-26',
      time: '14:20',
      amount: '₹25,000',
      fee: '₹500',
      netAmount: '₹24,500',
      method: 'Bank Transfer',
      methodType: 'bank',
      destination: 'SBI ****3456',
      utr: 'UTR425678901234',
      fullUTR: 'UTR425678901234567890',
      status: 'approved'
    },
    {
      id: 3,
      date: '2024-10-23',
      time: '11:30',
      amount: '₹10,000',
      fee: '₹10',
      netAmount: '₹9,990',
      method: 'USDT (TRC20)',
      methodType: 'usdt',
      destination: 'TXYZabc...def123',
      utr: '0x7a8b9c...def123',
      fullUTR: '0x7a8b9cdef123456789abcdef123456789abcdef123',
      status: 'approved'
    },
    {
      id: 4,
      date: '2024-10-20',
      time: '09:15',
      amount: '₹5,000',
      fee: '₹100',
      netAmount: '₹4,900',
      method: 'Bank Transfer',
      methodType: 'bank',
      destination: 'HDFC Bank ****6789',
      utr: 'UTR426789012345',
      fullUTR: 'UTR426789012345678901',
      status: 'rejected'
    },
    {
      id: 5,
      date: '2024-10-18',
      time: '16:50',
      amount: '₹20,000',
      fee: '₹400',
      netAmount: '₹19,600',
      method: 'Bank Transfer',
      methodType: 'bank',
      destination: 'SBI ****3456',
      utr: 'UTR427890123456',
      fullUTR: 'UTR427890123456789012',
      status: 'approved'
    }
  ]

  const getStatusConfig = (status) => {
    switch (status) {
      case 'approved':
        return {
          label: 'Completed',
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

  const filteredWithdrawals = withdrawals.filter(
    withdrawal => filterStatus === 'all' || withdrawal.status === filterStatus
  )

  const handleCopyUTR = (utr, fullUTR) => {
    navigator.clipboard.writeText(fullUTR)
    setCopiedId(utr)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B9D]/5 to-[#1E90FF]/5 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6B9D] via-[#1E90FF] to-[#FF6B9D] opacity-30" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#E0E0E0] mb-1">Withdrawal History</h2>
            <p className="text-sm text-[#a9b0b6]">{filteredWithdrawals.length} total withdrawals</p>
          </div>

          {/* Filter */}
          <div className="relative">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="appearance-none pl-10 pr-8 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
            >
              <option value="all" className="bg-[#0A0F1E]">All Status</option>
              <option value="approved" className="bg-[#0A0F1E]">Completed</option>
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
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Method</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Destination</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">UTR/TXID</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredWithdrawals.map((withdrawal, index) => {
                  const statusConfig = getStatusConfig(withdrawal.status)
                  const StatusIcon = statusConfig.icon
                  const MethodIcon = withdrawal.methodType === 'bank' ? Building2 : Coins

                  return (
                    <motion.tr
                      key={withdrawal.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-[#E0E0E0]">{withdrawal.date}</div>
                        <div className="text-xs text-[#a9b0b6]">{withdrawal.time}</div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-[#FF6B9D]">{withdrawal.amount}</div>
                        <div className="text-xs text-[#a9b0b6]">Fee: {withdrawal.fee}</div>
                        <div className="text-xs text-[#00FFB3] font-semibold">Net: {withdrawal.netAmount}</div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <MethodIcon size={16} className="text-[#a9b0b6]" />
                          <span className="text-sm text-[#E0E0E0]">{withdrawal.method}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="text-sm text-[#E0E0E0] font-mono">{withdrawal.destination}</span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#a9b0b6] font-mono">{withdrawal.utr}</span>
                          <button
                            onClick={() => handleCopyUTR(withdrawal.utr, withdrawal.fullUTR)}
                            className="p-1 rounded hover:bg-white/10 transition-colors"
                          >
                            {copiedId === withdrawal.utr ? (
                              <CheckCircle size={14} className="text-[#00FFB3]" />
                            ) : (
                              <Copy size={14} className="text-[#a9b0b6]" />
                            )}
                          </button>
                          {withdrawal.methodType === 'usdt' && (
                            <a
                              href={`https://tronscan.org/#/transaction/${withdrawal.fullUTR}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded hover:bg-white/10 transition-colors"
                            >
                              <ExternalLink size={14} className="text-[#a9b0b6] hover:text-[#00FFB3]" />
                            </a>
                          )}
                        </div>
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
          {filteredWithdrawals.map((withdrawal, index) => {
            const statusConfig = getStatusConfig(withdrawal.status)
            const StatusIcon = statusConfig.icon
            const MethodIcon = withdrawal.methodType === 'bank' ? Building2 : Coins

            return (
              <motion.div
                key={withdrawal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm text-[#a9b0b6] mb-1">{withdrawal.date} • {withdrawal.time}</p>
                    <p className="text-xl font-semibold text-[#FF6B9D]">{withdrawal.amount}</p>
                    <p className="text-xs text-[#a9b0b6]">Fee: {withdrawal.fee}</p>
                    <p className="text-sm text-[#00FFB3] font-semibold">Net: {withdrawal.netAmount}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color} border`}>
                    <StatusIcon size={14} />
                    {statusConfig.label}
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-[#a9b0b6]">Method:</span>
                    <div className="flex items-center gap-2">
                      <MethodIcon size={14} className="text-[#a9b0b6]" />
                      <span className="text-[#E0E0E0]">{withdrawal.method}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a9b0b6]">Destination:</span>
                    <span className="text-[#E0E0E0] font-mono text-xs">{withdrawal.destination}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#a9b0b6]">UTR/TXID:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#E0E0E0] font-mono text-xs">{withdrawal.utr}</span>
                      <button
                        onClick={() => handleCopyUTR(withdrawal.utr, withdrawal.fullUTR)}
                        className="p-1 rounded hover:bg-white/10"
                      >
                        {copiedId === withdrawal.utr ? (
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

        {filteredWithdrawals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#a9b0b6]">No withdrawals found</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default WithdrawHistory
