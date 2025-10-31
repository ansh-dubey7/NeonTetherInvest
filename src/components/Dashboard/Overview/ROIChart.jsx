import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { TrendingUp, Calendar } from 'lucide-react'

const ROIChart = () => {
  const [timeRange, setTimeRange] = useState('7d')

  // Dummy data for ROI growth
  const data = [
    { date: 'Oct 23', roi: 1200, investment: 75000 },
    { date: 'Oct 24', roi: 2450, investment: 75000 },
    { date: 'Oct 25', roi: 3680, investment: 75000 },
    { date: 'Oct 26', roi: 4920, investment: 75000 },
    { date: 'Oct 27', roi: 6150, investment: 75000 },
    { date: 'Oct 28', roi: 7400, investment: 75000 },
    { date: 'Oct 29', roi: 8650, investment: 75000 },
    { date: 'Oct 30', roi: 9890, investment: 75000 }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-white/10 bg-[#0A0F1E]/95 backdrop-blur-xl p-3 shadow-xl">
          <p className="text-xs text-[#a9b0b6] mb-1">{payload[0].payload.date}</p>
          <p className="text-sm font-semibold text-[#00FFB3]">
            ROI: ₹{payload[0].value.toLocaleString()}
          </p>
          <p className="text-xs text-[#a9b0b6]">
            Investment: ₹{payload[0].payload.investment.toLocaleString()}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">ROI Growth</h2>
          <p className="text-sm text-[#a9b0b6]">Your investment performance over time</p>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
          {['7d', '30d', '90d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                timeRange === range
                  ? 'bg-[#00FFB3] text-[#0A0F1E] shadow-lg'
                  : 'text-[#a9b0b6] hover:text-[#E0E0E0]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-white/5 p-3 border border-white/10">
          <p className="text-xs text-[#a9b0b6] mb-1">Total Earned</p>
          <p className="text-lg font-bold text-[#00FFB3]">₹9,890</p>
          <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
            <TrendingUp size={12} />
            +13.2%
          </p>
        </div>
        <div className="rounded-xl bg-white/5 p-3 border border-white/10">
          <p className="text-xs text-[#a9b0b6] mb-1">Avg Daily</p>
          <p className="text-lg font-bold text-[#1E90FF]">₹1,236</p>
          <p className="text-xs text-[#a9b0b6] mt-1">Per day</p>
        </div>
        <div className="rounded-xl bg-white/5 p-3 border border-white/10">
          <p className="text-xs text-[#a9b0b6] mb-1">ROI Rate</p>
          <p className="text-lg font-bold text-[#FFD700]">2%</p>
          <p className="text-xs text-[#a9b0b6] mt-1">Daily</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorROI" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FFB3" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00FFB3" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="date" 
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
              dataKey="roi" 
              stroke="#00FFB3" 
              strokeWidth={3}
              fill="url(#colorROI)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#a9b0b6]">
        <div className="flex items-center gap-1">
          <Calendar size={14} />
          <span>Last updated: Just now</span>
        </div>
        <span>Next payout in 12h 34m</span>
      </div>
    </div>
  )
}

export default ROIChart
