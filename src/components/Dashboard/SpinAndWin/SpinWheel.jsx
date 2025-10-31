import React, { useState } from 'react'
import { Zap } from 'lucide-react'

const SEGMENTS = [
  { label: '5 USDT', color: '#00FFB3' },
  { label: 'ROI Booster', color: '#1E90FF' },
  { label: '10 USDT', color: '#FFD700' },
  { label: 'Free Spin', color: '#FF6B9D' },
  { label: '15 USDT', color: '#FFD700' },
  { label: 'ROI Booster', color: '#1E90FF' },
  { label: '5 USDT', color: '#00FFB3' },
  { label: 'Free Spin', color: '#FF6B9D' }
]

const SpinWheel = ({ spinsLeft, onConsumeSpin, onComplete }) => {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)

  const spin = () => {
    if (isSpinning || spinsLeft <= 0) return
    
    setIsSpinning(true)
    onConsumeSpin?.()

    // Generate random rotation: 5-7 full spins + random segment position
    const randomDegrees = Math.floor(Math.random() * 360)
    const fullSpins = 1800 + (Math.floor(Math.random() * 3) * 360) // 5-7 full rotations
    const newRotation = rotation + fullSpins + randomDegrees
    
    setRotation(newRotation)

    // Calculate which segment we landed on
    const finalAngle = newRotation % 360
    const segmentAngle = 360 / SEGMENTS.length
    const segmentIndex = Math.floor(((360 - finalAngle + segmentAngle / 2) % 360) / segmentAngle)
    const prize = SEGMENTS[segmentIndex].label

    setTimeout(() => {
      onComplete?.(prize)
      setIsSpinning(false)
    }, 3000)
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Background Glow and Grid */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(closest-side, rgba(0,255,179,0.08), transparent 60%)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Wheel Container */}
        <div className="relative mx-auto w-full max-w-md">
          {/* Glow effect */}
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,255,179,0.15),transparent_60%)]" />
          
          {/* Wheel */}
          <div className="relative aspect-square w-full">
            <div 
              className="relative w-full h-full transition-transform duration-[3000ms] ease-out"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full rounded-full border-4 border-white/20 shadow-[0_0_80px_rgba(0,255,179,0.2)]">
                <defs>
                  <filter id="shadow">
                    <feDropShadow dx="0" dy="0" stdDeviation="2" floodOpacity="0.3"/>
                  </filter>
                  <linearGradient id="centerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#00FFB3', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#1E90FF', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                
                {/* Background circle */}
                <circle cx="100" cy="100" r="98" fill="rgba(255,255,255,0.05)" />
                
                {/* Wheel Segments */}
                {SEGMENTS.map((item, index) => {
                  const segmentAngle = 360 / SEGMENTS.length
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
                        {item.label}
                      </text>
                    </g>
                  )
                })}
                
                {/* Center circle with gradient */}
                <circle cx="100" cy="100" r="25" fill="url(#centerGradient)" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
              </svg>
              
              {/* Center Icon/Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <Zap size={28} className="text-white drop-shadow-lg" />
              </div>
            </div>
            
            {/* Pointer - Fixed at top, inside wheel */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-[#00FFB3] drop-shadow-[0_0_10px_rgba(0,255,179,0.8)] z-20" />
          </div>

          {/* Spin Button */}
          <div className="mt-8 text-center">
            <button
              onClick={spin}
              disabled={isSpinning || spinsLeft <= 0}
              className={`rounded-xl px-8 py-4 text-base sm:text-lg font-semibold transition-all ${
                isSpinning || spinsLeft <= 0
                  ? 'bg-white/10 text-[#a9b0b6] cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white shadow-[0_10px_30px_-10px_rgba(0,255,179,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)]'
              }`}
            >
              {isSpinning ? 'Spinning...' : 'Tap to Spin!'}
            </button>
            <p className="mt-3 text-sm text-[#a9b0b6]">
              {spinsLeft} {spinsLeft === 1 ? 'spin' : 'spins'} remaining
            </p>
          </div>
        </div>

        {/* Helper text */}
        <p className="mt-6 text-sm text-[#a9b0b6] text-center">
          Rewards: 5/10/15 USDT • ROI Booster • Free Spin
        </p>
      </div>
    </div>
  )
}

export default SpinWheel
