import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, LogIn, LogOut, Settings, CreditCard, Users, Filter } from 'lucide-react'

const ActivityLogs = () => {
  const [filterType, setFilterType] = useState('all')

  const activities = [
    {
      id: 1,
      type: 'login',
      action: 'Successful Login',
      description: 'Logged in from Chrome on Windows',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-30 18:45:23',
      icon: LogIn,
      color: 'text-[#00FFB3]',
      bg: 'bg-[#00FFB3]/10'
    },
    {
      id: 2,
      type: 'withdrawal',
      action: 'Withdrawal Request',
      description: 'Requested withdrawal of ₹15,000',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-30 14:30:15',
      icon: CreditCard,
      color: 'text-[#FF6B9D]',
      bg: 'bg-[#FF6B9D]/10'
    },
    {
      id: 3,
      type: 'deposit',
      action: 'Deposit Completed',
      description: 'Deposited ₹50,000 to Main Wallet',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-29 11:20:45',
      icon: CreditCard,
      color: 'text-[#00FFB3]',
      bg: 'bg-[#00FFB3]/10'
    },
    {
      id: 4,
      type: 'settings',
      action: 'Profile Updated',
      description: 'Updated phone number',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-28 16:15:30',
      icon: Settings,
      color: 'text-[#1E90FF]',
      bg: 'bg-[#1E90FF]/10'
    },
    {
      id: 5,
      type: 'referral',
      action: 'Referral Bonus',
      description: 'Earned ₹2,500 from referral commission',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-28 10:45:12',
      icon: Users,
      color: 'text-[#FFD700]',
      bg: 'bg-[#FFD700]/10'
    },
    {
      id: 6,
      type: 'login',
      action: 'Successful Login',
      description: 'Logged in from Chrome on Windows',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-27 09:30:00',
      icon: LogIn,
      color: 'text-[#00FFB3]',
      bg: 'bg-[#00FFB3]/10'
    },
    {
      id: 7,
      type: 'settings',
      action: 'Password Changed',
      description: 'Successfully changed account password',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-26 14:20:18',
      icon: Settings,
      color: 'text-[#1E90FF]',
      bg: 'bg-[#1E90FF]/10'
    },
    {
      id: 8,
      type: 'logout',
      action: 'Logged Out',
      description: 'Logged out from all devices',
      ip: '103.45.67.89',
      location: 'Mumbai, India',
      timestamp: '2024-10-25 20:15:45',
      icon: LogOut,
      color: 'text-red-400',
      bg: 'bg-red-400/10'
    }
  ]

  const filteredActivities = activities.filter(
    activity => filterType === 'all' || activity.type === filterType
  )

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FFD700] via-[#00FFB3] to-[#FFD700] opacity-30" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#FFA500]">
              <Activity size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Activity Logs</h2>
              <p className="text-sm text-[#a9b0b6]">{filteredActivities.length} recent activities</p>
            </div>
          </div>

          {/* Filter */}
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none pl-10 pr-8 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
            >
              <option value="all" className="bg-[#0A0F1E]">All Activities</option>
              <option value="login" className="bg-[#0A0F1E]">Login</option>
              <option value="logout" className="bg-[#0A0F1E]">Logout</option>
              <option value="deposit" className="bg-[#0A0F1E]">Deposits</option>
              <option value="withdrawal" className="bg-[#0A0F1E]">Withdrawals</option>
              <option value="settings" className="bg-[#0A0F1E]">Settings</option>
              <option value="referral" className="bg-[#0A0F1E]">Referrals</option>
            </select>
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a9b0b6] pointer-events-none" />
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="max-h-[600px] overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {filteredActivities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative pl-8 pb-4 border-l-2 border-white/10 last:border-l-0 last:pb-0"
              >
                {/* Timeline Dot */}
                <div className={`absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full ${activity.bg} border-2 border-white/20`}>
                  <div className={`absolute inset-0 rounded-full ${activity.bg} animate-ping opacity-75`} />
                </div>

                {/* Activity Card */}
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-all group">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${activity.bg} flex-shrink-0`}>
                      <Icon size={18} className={activity.color} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-semibold text-[#E0E0E0]">{activity.action}</h3>
                        <span className="text-xs text-[#a9b0b6] whitespace-nowrap">{activity.timestamp}</span>
                      </div>
                      
                      <p className="text-sm text-[#a9b0b6] mb-2">{activity.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#a9b0b6]">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00FFB3]" />
                          {activity.ip}
                        </span>
                        <span>•</span>
                        <span>{activity.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#a9b0b6]">No activities found</p>
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-6 p-4 rounded-xl border border-[#FFD700]/20 bg-[#FFD700]/5">
          <p className="text-sm text-[#cfd3d6] leading-relaxed">
            <span className="text-[#FFD700] font-semibold">Note:</span> Activity logs are kept for 90 days. If you notice any suspicious activity, please contact support immediately.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ActivityLogs
