import React from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { TrendingUp } from 'lucide-react'

const WalletBreakdownChart = () => {
  // Mock data for wallet breakdown
  const data = [
    { name: 'Deposits', value: 50000, color: '#00FFB3' },
    { name: 'ROI Earned', value: 32180, color: '#1E90FF' },
    { name: 'Bonus', value: 8420, color: '#FFD700' },
    { name: 'Withdrawn', value: 36730, color: '#FF6B9D' }
  ]

  const totalValue = data.reduce((sum, item) => sum + item.value, 0)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-white/10 bg-[#0A0F1E]/95 backdrop-blur-xl p-3 shadow-xl">
          <p className="text-sm font-semibold text-[#E0E0E0] mb-1">{payload[0].name}</p>
          <p className="text-lg font-bold" style={{ color: payload[0].payload.color }}>
            ₹{payload[0].value.toLocaleString()}
          </p>
          <p className="text-xs text-[#a9b0b6]">
            {((payload[0].value / totalValue) * 100).toFixed(1)}% of total
          </p>
        </div>
      )
    }
    return null
  }

  const CustomLegend = ({ payload }) => {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        {payload.map((entry, index) => (
          <motion.div
            key={`legend-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <div className="flex-1">
              <p className="text-xs text-[#a9b0b6]">{entry.value}</p>
              <p className="text-sm font-semibold text-[#E0E0E0]">
                ₹{data[index].value.toLocaleString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FFB3] via-[#1E90FF] to-[#00FFB3] opacity-30" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#1E90FF] to-[#1565C0]">
              <TrendingUp size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#E0E0E0]">Wallet Breakdown</h2>
              <p className="text-sm text-[#a9b0b6]">Distribution of your funds</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-xs text-[#a9b0b6]">Total Value</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] bg-clip-text text-transparent">
              ₹{totalValue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Pie Chart */}
          <div className="w-full md:w-1/2 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Stats */}
          <div className="w-full md:w-1/2 space-y-4">
            {data.map((item, index) => {
              const percentage = ((item.value / totalValue) * 100).toFixed(1)
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm font-medium text-[#E0E0E0]">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold" style={{ color: item.color }}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-[#E0E0E0]">
                      ₹{item.value.toLocaleString()}
                    </span>
                    <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-6 p-4 rounded-xl border border-[#1E90FF]/20 bg-[#1E90FF]/5">
          <p className="text-sm text-[#cfd3d6]">
            <span className="text-[#1E90FF] font-semibold">Insight:</span> Your ROI earnings represent {((data[1].value / totalValue) * 100).toFixed(1)}% of your total wallet activity. Keep investing to maximize returns!
          </p>
        </div>
      </div>
    </div>
  )
}

export default WalletBreakdownChart
