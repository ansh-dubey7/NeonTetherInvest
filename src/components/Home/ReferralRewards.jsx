import React, { useState } from 'react'
import { Gift, Wallet, Users, Trophy } from 'lucide-react'

const ReferralRewards = () => {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)

  const referralLevels = [
    { 
      level: 'L1 - Elite', 
      bonus: '10%', 
      plan: 'Elite Plan',
      requirement: '₹50,001+ / 50,001+ USDT',
      color: 'from-[#FFD700] to-[#FFA500]'
    },
    { 
      level: 'L2 - Premium', 
      bonus: '5%', 
      plan: 'Premium Plan',
      requirement: '₹25,001-₹50,000 / 25,001-50,000 USDT',
      color: 'from-[#C0C0C0] to-[#A8A8A8]'
    },
    { 
      level: 'L3 - Standard', 
      bonus: '2.5%', 
      plan: 'Standard Plan',
      requirement: '₹10,001-₹25,000 / 5,001-25,000 USDT',
      color: 'from-[#CD7F32] to-[#B8860B]'
    },
    { 
      level: 'L4 - Basic', 
      bonus: '1%', 
      plan: 'Basic Plan',
      requirement: '₹500-₹10,000 / 10-5,000 USDT',
      color: 'from-[#00FFB3] to-[#1E90FF]'
    }
  ]

  const spinRewards = [
    { reward: '5 USDT', color: '#00FFB3' },
    { reward: '0 USDT', color: '#FF4444' },
    { reward: '10 USDT', color: '#FFD700' },
    { reward: 'ROI Booster', color: '#1E90FF' },
    { reward: '2 USDT', color: '#00FFB3' },
    { reward: '0 USDT', color: '#FF4444' },
    { reward: '15 USDT', color: '#FFD700' },
    { reward: '5% Bonus', color: '#1E90FF' }
  ]

  const handleSpin = () => {
    if (isSpinning) return
    
    setIsSpinning(true)
    // Generate random rotation: 5-7 full spins (1800-2520 degrees) + random segment position
    const randomDegrees = Math.floor(Math.random() * 360)
    const fullSpins = 1800 + (Math.floor(Math.random() * 3) * 360) // 5-7 full rotations
    const newRotation = rotation + fullSpins + randomDegrees
    
    setRotation(newRotation)
    setTimeout(() => setIsSpinning(false), 3000)
  }

  return (
    <section id="referral" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_80%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/4 right-1/3 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/3 left-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            Referral Rewards Program
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Earn deposit-based bonuses on every referral investment. Higher deposits unlock better bonus tiers, and every referral deposit gives you a spin to win exciting rewards!
          </p>
        </div>

        {/* Referral Bonus Levels */}
        <div className="mb-12 lg:mb-16">
          <h3 className="text-xl sm:text-2xl font-semibold text-center mb-8">
            Deposit-Based Bonus Levels
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {referralLevels.map((level, index) => (
              <div
                key={level.level}
                className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 sm:p-6 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_20px_rgba(0,255,179,0.3)] cursor-pointer group"
              >
                {/* Level Badge */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r ${level.color} text-[#0A0F1E] text-xs font-semibold`}>
                  {level.level}
                </div>
                
                <div className="mt-4 text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-[#00FFB3] mb-2">
                    {level.bonus}
                  </div>
                  <div className="text-sm font-semibold text-[#E0E0E0] mb-2">
                    {level.plan}
                  </div>
                  <div className="text-xs text-[#a9b0b6] leading-relaxed">
                    {level.requirement}
                  </div>
                </div>

                {/* Bonus Info */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-center gap-2 text-xs text-[#cfd3d6]">
                    <Wallet size={14} className="text-[#00FFB3]" />
                    <span>Bonus Wallet</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Important Note */}
          <div className="mt-8 rounded-2xl border border-[#00FFB3]/20 bg-gradient-to-br from-[#00FFB3]/5 to-transparent p-5">
            <div className="flex items-start gap-3">
              <Gift className="text-[#00FFB3] mt-1 flex-shrink-0" size={20} />
              <div>
                <h4 className="text-sm font-semibold text-[#E0E0E0] mb-1">How It Works</h4>
                <p className="text-xs sm:text-sm text-[#cfd3d6] leading-relaxed">
                  Earn bonuses only on referral <strong>deposits</strong> (not on ROI). The bonus percentage depends on which investment plan your referral chooses. All bonuses are credited directly to your <strong>Bonus Wallet</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Spin & Win Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Spin Wheel */}
          <div className="order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-md">
              {/* Glow effect */}
              <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,255,179,0.15),transparent_60%)]" />
              
              {/* Wheel Container */}
              <div className="relative aspect-square w-full">
                
                <div 
                  className="relative w-full h-full transition-transform duration-[3000ms] ease-out"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  <svg viewBox="0 0 200 200" className="w-full h-full rounded-full border-4 border-white/20 shadow-[0_0_80px_rgba(0,255,179,0.2)]">
                    <defs>
                      {/* Define gradients for better visuals */}
                      <filter id="shadow">
                        <feDropShadow dx="0" dy="0" stdDeviation="2" floodOpacity="0.3"/>
                      </filter>
                    </defs>
                    
                    {/* Background circle */}
                    <circle cx="100" cy="100" r="98" fill="rgba(255,255,255,0.05)" />
                    
                    {/* Wheel Segments */}
                    {spinRewards.map((item, index) => {
                      const segmentAngle = 360 / spinRewards.length
                      const startAngle = segmentAngle * index - 90
                      const endAngle = startAngle + segmentAngle
                      
                      // Convert to radians
                      const startRad = (startAngle * Math.PI) / 180
                      const endRad = (endAngle * Math.PI) / 180
                      
                      // Calculate path points
                      const x1 = 100 + 98 * Math.cos(startRad)
                      const y1 = 100 + 98 * Math.sin(startRad)
                      const x2 = 100 + 98 * Math.cos(endRad)
                      const y2 = 100 + 98 * Math.sin(endRad)
                      
                      // Text position (middle of segment, 70% from center)
                      const textAngle = startAngle + segmentAngle / 2
                      const textRad = (textAngle * Math.PI) / 180
                      const textX = 100 + 65 * Math.cos(textRad)
                      const textY = 100 + 65 * Math.sin(textRad)
                      
                      return (
                        <g key={index}>
                          {/* Segment path */}
                          <path
                            d={`M 100 100 L ${x1} ${y1} A 98 98 0 0 1 ${x2} ${y2} Z`}
                            fill={item.color}
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="1"
                            opacity="0.9"
                          />
                          
                          {/* Text */}
                          <text
                            x={textX}
                            y={textY}
                            fill="white"
                            fontSize="9"
                            fontWeight="bold"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            transform={`rotate(${textAngle + 90}, ${textX}, ${textY})`}
                            filter="url(#shadow)"
                          >
                            {item.reward}
                          </text>
                        </g>
                      )
                    })}
                    
                    {/* Center circle with icon */}
                    <circle cx="100" cy="100" r="25" fill="url(#centerGradient)" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                    <defs>
                      <linearGradient id="centerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#00FFB3', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#1E90FF', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Trophy Icon in Center */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <Trophy size={28} className="text-white drop-shadow-lg" />
                  </div>
                </div>
                
                {/* Pointer - Fixed at top, inside wheel */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-[#00FFB3] drop-shadow-[0_0_10px_rgba(0,255,179,0.8)] z-20" />
              </div>

              {/* Spin Button */}
              <div className="mt-8 text-center">
                <button
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className="rounded-xl bg-[#00FFB3] px-8 py-4 text-[#0A0F1E] font-semibold text-base sm:text-lg shadow-[0_10px_30px_-10px_rgba(0,255,179,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSpinning ? 'Spinning...' : 'Spin to Win!'}
                </button>
                <p className="mt-3 text-xs sm:text-sm text-[#a9b0b6]">
                  Get 1 free spin for every referral deposit
                </p>
              </div>
            </div>
          </div>

          {/* Spin Rewards Info */}
          <div className="order-1 lg:order-2">
            <h3 className="text-xl sm:text-2xl font-semibold mb-6">
              Spin & Win Rewards
            </h3>
            
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-[#00FFB3] shadow-[0_0_10px_#00FFB3]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0] mb-1">Instant USDT Rewards</div>
                    <div className="text-xs text-[#a9b0b6]">Win 2, 5, 10, or 15 USDT instantly credited to your wallet</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-[#1E90FF] shadow-[0_0_10px_#1E90FF]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0] mb-1">ROI Booster</div>
                    <div className="text-xs text-[#a9b0b6]">Increase your daily ROI by 0.5% for 7 days</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0] mb-1">Bonus Multiplier</div>
                    <div className="text-xs text-[#a9b0b6]">Get 5% extra on your next referral bonus</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                <div className="flex items-start gap-3">
                  <Users className="text-[#00FFB3] mt-1 flex-shrink-0" size={16} />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0] mb-1">How to Earn Spins</div>
                    <div className="text-xs text-[#a9b0b6]">Each time your referral makes a deposit, you receive 1 free spin. No limits!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Referrals', value: '2,450+', icon: Users },
            { label: 'Bonuses Paid', value: '₹5.2M', icon: Wallet },
            { label: 'Active Referrers', value: '1,200+', icon: Gift },
            { label: 'Avg. Bonus', value: '₹2,100', icon: Trophy },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 text-center transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/50 hover:shadow-[0_0_25px_rgba(0,255,179,0.4)] hover:scale-105 cursor-pointer"
            >
              <div className="flex justify-center mb-2">
                <stat.icon size={24} className="text-[#00FFB3]" />
              </div>
              <div className="text-lg sm:text-2xl font-semibold text-[#00FFB3]">{stat.value}</div>
              <div className="text-xs sm:text-sm text-[#cfd3d6] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReferralRewards


