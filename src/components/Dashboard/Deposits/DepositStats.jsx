import React from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, Wallet, Calendar } from 'lucide-react'

const DepositStats = () => {
  // Dummy data for deposit trends
  const depositData = [
    { month: 'Jan', deposits: 15000, roi: 300 },
    { month: 'Feb', deposits: 22000, roi: 440 },
    { month: 'Mar', deposits: 18000, roi: 360 },
    { month: 'Apr', deposits: 30000, roi: 600 },
    { month: 'May', deposits: 35000, roi: 700 },
    { month: 'Jun', deposits: 42000, roi: 840 }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-white/10 bg-[#0A0F1E]/95 backdrop-blur-xl p-3 shadow-xl">
          <p className="text-xs text-[#a9b0b6] mb-1">{payload[0].payload.month}</p>
          <p className="text-sm font-semibold text-[#00FFB3]">
            Deposits: ₹{payload[0].value.toLocaleString()}
          </p>
          <p className="text-sm font-semibold text-[#1E90FF]">
            ROI: ₹{payload[1].value.toLocaleString()}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent opacity-50" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#1E90FF] to-[#1565C0] shadow-[0_0_20px_rgba(30,144,255,0.4)]">
              <TrendingUp size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Deposit Trends</h2>
              <p className="text-xs text-[#a9b0b6]">Last 6 months performance</p>
            </div>
          </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-400/10 border border-green-400/20">
          <TrendingUp size={14} className="text-green-400" />
          <span className="text-xs font-semibold text-green-400">+28.5%</span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-white/5 p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Wallet size={16} className="text-[#00FFB3]" />
            <p className="text-xs text-[#a9b0b6]">Total Deposits</p>
          </div>
          <p className="text-xl font-bold text-[#00FFB3]">₹1,62,000</p>
          <p className="text-xs text-green-400 mt-1">+15.2% from last month</p>
        </div>
        <div className="rounded-xl bg-white/5 p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-[#1E90FF]" />
            <p className="text-xs text-[#a9b0b6]">Avg ROI</p>
          </div>
          <p className="text-xl font-bold text-[#1E90FF]">₹540</p>
          <p className="text-xs text-[#a9b0b6] mt-1">Per month</p>
        </div>
        <div className="rounded-xl bg-white/5 p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={16} className="text-[#FFD700]" />
            <p className="text-xs text-[#a9b0b6]">This Month</p>
          </div>
          <p className="text-xl font-bold text-[#FFD700]">₹42,000</p>
          <p className="text-xs text-green-400 mt-1">+20% growth</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={depositData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDeposits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FFB3" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00FFB3" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorROI" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1E90FF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#1E90FF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="month" 
              stroke="#a9b0b6" 
              style={{ fontSize: '12px' }}
              tickLine={false}
            />
            <YAxis 
              stroke="#a9b0b6" 
              style={{ fontSize: '12px' }}
              tickLine={false}
              tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="deposits" 
              stroke="#00FFB3" 
              strokeWidth={2}
              fill="url(#colorDeposits)" 
              animationDuration={1500}
            />
            <Area 
              type="monotone" 
              dataKey="roi" 
              stroke="#1E90FF" 
              strokeWidth={2}
              fill="url(#colorROI)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#00FFB3]" />
          <span className="text-xs text-[#a9b0b6]">Deposits</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#1E90FF]" />
          <span className="text-xs text-[#a9b0b6]">ROI Earned</span>
        </div>
      </div>
      </div>
    </motion.div>
  )
}

export default DepositStats
