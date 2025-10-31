import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { History, Filter, Gift, Sparkles } from 'lucide-react'

const SpinHistory = ({ history }) => {
  const [filterType, setFilterType] = useState('all')

  const filtered = history.filter(h => {
    if (filterType === 'all') return true
    if (filterType === 'usdt') return h.reward.includes('USDT')
    if (filterType === 'free') return h.reward === 'Free Spin'
    if (filterType === 'booster') return h.reward === 'ROI Booster'
    return true
  })

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#1E90FF]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FFD700] via-[#1E90FF] to-[#FFD700] opacity-30" />
      
      <div className="relative">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#FFA500]">
              <History size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Spin History</h2>
              <p className="text-sm text-[#a9b0b6]">{filtered.length} records</p>
            </div>
          </div>

          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none pl-10 pr-8 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
            >
              <option value="all" className="bg-[#0A0F1E]">All Rewards</option>
              <option value="usdt" className="bg-[#0A0F1E]">USDT Only</option>
              <option value="booster" className="bg-[#0A0F1E]">ROI Booster</option>
              <option value="free" className="bg-[#0A0F1E]">Free Spins</option>
            </select>
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a9b0b6] pointer-events-none" />
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Date & Time</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Reward</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((row, idx) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-[#E0E0E0]">{row.date}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {row.reward.includes('USDT') ? (
                          <Sparkles size={16} className="text-[#FFD700]" />
                        ) : row.reward === 'Free Spin' ? (
                          <Sparkles size={16} className="text-[#00FFB3]" />
                        ) : (
                          <Gift size={16} className="text-[#1E90FF]" />
                        )}
                        <span className="text-sm font-semibold text-[#E0E0E0]">{row.reward}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${row.status === 'Claimed' ? 'bg-green-400/10 border-green-400/20 text-green-400' : 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400'}`}>
                        {row.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden space-y-4">
          {filtered.map((row, idx) => (
            <motion.div
              key={row.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm text-[#a9b0b6]">{row.date}</p>
                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${row.status === 'Claimed' ? 'bg-green-400/10 border-green-400/20 text-green-400' : 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400'}`}>
                  {row.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {row.reward.includes('USDT') ? (
                  <Sparkles size={16} className="text-[#FFD700]" />
                ) : row.reward === 'Free Spin' ? (
                  <Sparkles size={16} className="text-[#00FFB3]" />
                ) : (
                  <Gift size={16} className="text-[#1E90FF]" />
                )}
                <p className="text-base font-semibold text-[#E0E0E0]">{row.reward}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#a9b0b6]">No spin history found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SpinHistory
