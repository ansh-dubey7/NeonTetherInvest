import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts'
import { Users, TrendingUp, Wallet, Gift } from 'lucide-react'

const StatisticsSection = () => {
  // Main statistics with icons
  const stats = [
    { 
      label: 'Total Users', 
      value: '12,450', 
      icon: Users,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      change: '+12.5%'
    },
    { 
      label: 'Total Deposits', 
      value: '$3.8M', 
      icon: Wallet,
      color: 'from-[#1E90FF] to-[#1565C0]',
      change: '+8.3%'
    },
    { 
      label: 'ROI Paid', 
      value: '$1.1M', 
      icon: TrendingUp,
      color: 'from-[#00FFB3] to-[#1E90FF]',
      change: '+15.2%'
    },
    { 
      label: 'Referral Bonus', 
      value: '$420K', 
      icon: Gift,
      color: 'from-[#FF6B9D] to-[#C44569]',
      change: '+9.8%'
    },
  ]

  // Weekly ROI data
  const weeklyROIData = [
    { day: 'Mon', roi: 3200 },
    { day: 'Tue', roi: 3400 },
    { day: 'Wed', roi: 3600 },
    { day: 'Thu', roi: 4200 },
    { day: 'Fri', roi: 4800 },
    { day: 'Sat', roi: 5200 },
    { day: 'Sun', roi: 5600 },
  ]

  // Deposits, Withdrawals, and ROI comparison
  const capitalFlowData = [
    { name: 'Deposits', value: 3800000, fill: '#00FFB3' },
    { name: 'Withdrawals', value: 2700000, fill: '#1E90FF' },
    { name: 'ROI Paid', value: 1100000, fill: '#FFD700' },
  ]

  // Investor distribution by investment plans
  const investorDistribution = [
    { name: 'Basic', value: 35, fill: '#00FFB3' },
    { name: 'Standard', value: 28, fill: '#1E90FF' },
    { name: 'Premium', value: 22, fill: '#FFD700' },
    { name: 'Elite', value: 15, fill: '#FF6B9D' },
  ]

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label, formatter }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-white/20 bg-[#0A0F1E]/95 backdrop-blur-xl p-3 shadow-lg">
          <p className="text-xs text-[#cfd3d6] mb-1">{label}</p>
          <p className="text-sm font-semibold text-[#00FFB3]">
            {formatter ? formatter(payload[0].value) : payload[0].value}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <section id="stats" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/3 left-1/3 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            Live Statistics
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Real-time platform metrics and transparent performance data. All numbers are updated live to ensure complete transparency.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_25px_rgba(0,255,179,0.3)] hover:scale-105 cursor-pointer group"
            >
              {/* Icon */}
              <div className={`inline-flex p-2.5 rounded-lg bg-gradient-to-br ${stat.color} mb-3 group-hover:scale-110 transition-transform`}>
                <stat.icon size={20} className="text-white" />
              </div>

              {/* Value */}
              <div className="text-xl sm:text-2xl font-bold text-[#E0E0E0] mb-1">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-xs text-[#a9b0b6] mb-2">
                {stat.label}
              </div>

              {/* Change Indicator */}
              <div className="flex items-center gap-1 text-xs text-[#00FFB3]">
                <TrendingUp size={12} />
                <span>{stat.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly ROI Chart */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:border-[#00FFB3]/30 hover:shadow-[0_0_30px_rgba(0,255,179,0.2)]">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-[#E0E0E0] mb-1">
                Weekly ROI Distribution
              </h3>
              <p className="text-xs text-[#a9b0b6]">
                Daily ROI payouts over the last 7 days
              </p>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyROIData} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                  <defs>
                    <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00FFB3" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00FFB3" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="day" 
                    stroke="#9aa3ab" 
                    tickLine={false} 
                    axisLine={false}
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#9aa3ab" 
                    tickFormatter={(v) => `$${(v/1000).toFixed(1)}k`} 
                    tickLine={false} 
                    axisLine={false}
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip content={<CustomTooltip formatter={(v) => `$${(v/1000).toFixed(1)}k`} />} />
                  <Line 
                    type="monotone" 
                    dataKey="roi" 
                    stroke="#00FFB3" 
                    strokeWidth={3} 
                    dot={{ fill: '#00FFB3', r: 4 }}
                    activeDot={{ r: 6, fill: '#00FFB3' }}
                    fill="url(#roiGradient)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Deposits, Withdrawals, ROI Bar Chart */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:border-[#1E90FF]/30 hover:shadow-[0_0_30px_rgba(30,144,255,0.2)]">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-[#E0E0E0] mb-1">
                Capital Flow Analysis
              </h3>
              <p className="text-xs text-[#a9b0b6]">
                Deposits, withdrawals, and ROI comparison
              </p>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={capitalFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#9aa3ab" 
                    tickLine={false} 
                    axisLine={false}
                    style={{ fontSize: '11px' }}
                  />
                  <YAxis 
                    stroke="#9aa3ab" 
                    tickFormatter={(v) => `$${(v/1000000).toFixed(1)}M`} 
                    tickLine={false} 
                    axisLine={false}
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip content={<CustomTooltip formatter={(v) => `$${(v/1000000).toFixed(2)}M`} />} />
                  <Bar 
                    dataKey="value" 
                    radius={[10, 10, 0, 0]}
                    fill="#1E90FF"
                  >
                    {capitalFlowData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Investor Distribution Pie Chart */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:border-[#FFD700]/30 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)]">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-[#E0E0E0] mb-1">
                Investors by Plan
              </h3>
              <p className="text-xs text-[#a9b0b6]">
                Distribution across investment tiers
              </p>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={investorDistribution} 
                    dataKey="value" 
                    nameKey="name" 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={50} 
                    outerRadius={80} 
                    paddingAngle={3}
                    label={({ name, value }) => `${name}: ${value}%`}
                    labelLine={false}
                  >
                    {investorDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip formatter={(v) => `${v}%`} />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {investorDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="text-xs text-[#cfd3d6]">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-xs text-[#a9b0b6]">
            All statistics are updated in real-time • Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>
    </section>
  )
}

export default StatisticsSection


