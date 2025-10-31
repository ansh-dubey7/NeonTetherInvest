import React from 'react'
import { motion } from 'framer-motion'
import { History, User, TrendingUp, CheckCircle } from 'lucide-react'

const ReferralHistory = () => {
  // Mock referral history data
  const referralHistory = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh.k@email.com',
      joinDate: '2024-10-25',
      plan: 'Premium Plan',
      level: 'L2',
      investment: '₹30,000',
      commission: '₹1,500',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.s@email.com',
      joinDate: '2024-10-22',
      plan: 'Elite Plan',
      level: 'L1',
      investment: '₹55,000',
      commission: '₹5,500',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Amit Patel',
      email: 'amit.p@email.com',
      joinDate: '2024-10-20',
      plan: 'Standard Plan',
      level: 'L3',
      investment: '₹15,000',
      commission: '₹300',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      email: 'sneha.r@email.com',
      joinDate: '2024-10-18',
      plan: 'Basic Plan',
      level: 'L4',
      investment: '₹5,000',
      commission: '₹50',
      status: 'Inactive'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram.s@email.com',
      joinDate: '2024-10-15',
      plan: 'Premium Plan',
      level: 'L2',
      investment: '₹40,000',
      commission: '₹2,000',
      status: 'Active'
    }
  ]

  const getLevelColor = (level) => {
    switch (level) {
      case 'L1': return 'from-[#FF6B9D] to-[#C44569]'
      case 'L2': return 'from-[#FFD700] to-[#FFA500]'
      case 'L3': return 'from-[#1E90FF] to-[#1565C0]'
      case 'L4': return 'from-[#00FFB3] to-[#1E90FF]'
      default: return 'from-[#00FFB3] to-[#1E90FF]'
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/5 to-[#1E90FF]/5 opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#1E90FF] to-[#1565C0]">
              <History size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Referral History</h2>
              <p className="text-sm text-[#a9b0b6]">{referralHistory.length} total referrals</p>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Join Date</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Plan</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Level</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Investment</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Commission</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#a9b0b6] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {referralHistory.map((referral, index) => (
                <motion.tr
                  key={referral.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] flex items-center justify-center">
                        <User size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#E0E0E0]">{referral.name}</p>
                        <p className="text-xs text-[#a9b0b6]">{referral.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <p className="text-sm text-[#E0E0E0]">{referral.joinDate}</p>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <p className="text-sm text-[#E0E0E0]">{referral.plan}</p>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${getLevelColor(referral.level)} text-white text-xs font-bold`}>
                      {referral.level}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-[#00FFB3]" />
                      <span className="text-sm font-semibold text-[#00FFB3]">{referral.investment}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <p className="text-sm font-bold text-[#FFD700]">{referral.commission}</p>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      referral.status === 'Active' 
                        ? 'bg-green-400/10 border border-green-400/20 text-green-400'
                        : 'bg-red-400/10 border border-red-400/20 text-red-400'
                    }`}>
                      {referral.status === 'Active' && <CheckCircle size={12} />}
                      {referral.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {referralHistory.map((referral, index) => (
            <motion.div
              key={referral.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] flex items-center justify-center">
                    <User size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#E0E0E0]">{referral.name}</p>
                    <p className="text-xs text-[#a9b0b6]">{referral.email}</p>
                  </div>
                </div>
                <span className={`inline-flex px-2 py-1 rounded-full bg-gradient-to-r ${getLevelColor(referral.level)} text-white text-xs font-bold`}>
                  {referral.level}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#a9b0b6]">Joined:</span>
                  <span className="text-[#E0E0E0]">{referral.joinDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a9b0b6]">Plan:</span>
                  <span className="text-[#E0E0E0]">{referral.plan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a9b0b6]">Investment:</span>
                  <span className="text-[#00FFB3] font-semibold">{referral.investment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a9b0b6]">Commission:</span>
                  <span className="text-[#FFD700] font-bold">{referral.commission}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <span className="text-[#a9b0b6]">Status:</span>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    referral.status === 'Active' 
                      ? 'bg-green-400/10 border border-green-400/20 text-green-400'
                      : 'bg-red-400/10 border border-red-400/20 text-red-400'
                  }`}>
                    {referral.status === 'Active' && <CheckCircle size={12} />}
                    {referral.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-white/5 border border-white/10 p-4">
            <p className="text-xs text-[#a9b0b6] mb-1">Total Investment</p>
            <p className="text-xl font-bold text-[#00FFB3]">
              ₹{referralHistory.reduce((sum, r) => sum + parseInt(r.investment.replace(/[₹,]/g, '')), 0).toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4">
            <p className="text-xs text-[#a9b0b6] mb-1">Total Commission</p>
            <p className="text-xl font-bold text-[#FFD700]">
              ₹{referralHistory.reduce((sum, r) => sum + parseInt(r.commission.replace(/[₹,]/g, '')), 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReferralHistory
