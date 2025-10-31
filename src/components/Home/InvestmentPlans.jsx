import React from 'react'
import { TrendingUp, Wallet, Lock, ArrowLeftRight } from 'lucide-react'

const InvestmentPlans = () => {
  const plans = [
    {
      plan: 'Basic',
      inrMin: '₹500',
      inrMax: '₹10,000',
      usdtMin: '10 USDT',
      usdtMax: '5,000 USDT',
      dailyROI: '1.0%',
      lockPeriod: 'Up to 1 Year',
      withdrawal: '1 Daily Payout'
    },
    {
      plan: 'Standard',
      inrMin: '₹10,001',
      inrMax: '₹25,000',
      usdtMin: '5,001 USDT',
      usdtMax: '25,000 USDT',
      dailyROI: '1.5%',
      lockPeriod: 'Up to 1 Year',
      withdrawal: '1 Daily Payout'
    },
    {
      plan: 'Premium',
      inrMin: '₹25,001',
      inrMax: '₹50,000',
      usdtMin: '25,001 USDT',
      usdtMax: '50,000 USDT',
      dailyROI: '2.0%',
      lockPeriod: 'Up to 1 Year',
      withdrawal: '1 Daily Payout'
    },
    {
      plan: 'Elite',
      inrMin: '₹50,001',
      inrMax: '₹50,000+',
      usdtMin: '50,001 USDT',
      usdtMax: '100,000 USDT',
      dailyROI: '2.5%',
      lockPeriod: 'Up to 1 Year',
      withdrawal: '1 Daily Payout'
    }
  ]

  return (
    <section id="plans" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_80%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            USDT Fixed Deposit Plans
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Secure your financial future with our transparent USDT fixed deposit plans. Earn guaranteed daily returns with flexible investment options tailored to your goals.
          </p>
        </div>

        {/* Investment Plans Table - Desktop */}
        <div className="hidden lg:block mt-8 lg:mt-12">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl">
            {/* Table Header */}
            <div className="bg-gradient-to-r from-[#00FFB3]/10 to-[#1E90FF]/10 border-b border-white/10">
              <div className="grid grid-cols-8 gap-4 px-6 py-4">
                <div className="text-sm font-semibold text-[#00FFB3]">Plan</div>
                <div className="text-sm font-semibold text-[#00FFB3]">INR Min</div>
                <div className="text-sm font-semibold text-[#00FFB3]">INR Max</div>
                <div className="text-sm font-semibold text-[#00FFB3]">USDT Min</div>
                <div className="text-sm font-semibold text-[#00FFB3]">USDT Max</div>
                <div className="text-sm font-semibold text-[#00FFB3]">Daily ROI</div>
                <div className="text-sm font-semibold text-[#00FFB3]">Lock Period</div>
                <div className="text-sm font-semibold text-[#00FFB3]">Withdrawal</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-white/5">
              {plans.map((plan) => (
                <div
                  key={plan.plan}
                  className="grid grid-cols-8 gap-4 px-6 py-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:shadow-[0_0_20px_rgba(0,255,179,0.2)] cursor-pointer group"
                >
                  <div className="text-base font-semibold text-[#E0E0E0] group-hover:text-[#00FFB3] transition-colors">
                    {plan.plan}
                  </div>
                  <div className="text-sm text-[#cfd3d6]">{plan.inrMin}</div>
                  <div className="text-sm text-[#cfd3d6]">{plan.inrMax}</div>
                  <div className="text-sm text-[#cfd3d6]">{plan.usdtMin}</div>
                  <div className="text-sm text-[#cfd3d6]">{plan.usdtMax}</div>
                  <div className="text-sm font-semibold text-[#00FFB3]">{plan.dailyROI}</div>
                  <div className="text-sm text-[#cfd3d6]">{plan.lockPeriod}</div>
                  <div className="text-sm text-[#cfd3d6]">{plan.withdrawal}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Investment Plans Cards - Mobile & Tablet */}
        <div className="lg:hidden mt-8 space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.plan}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_20px_rgba(0,255,179,0.3)] cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-[#00FFB3]">{plan.plan}</h3>
                <span className="text-lg font-semibold text-[#00FFB3]">{plan.dailyROI}</span>
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-[#a9b0b6] mb-1">INR Range</div>
                    <div className="text-sm text-[#cfd3d6]">{plan.inrMin} - {plan.inrMax}</div>
                  </div>
                  <div>
                    <div className="text-xs text-[#a9b0b6] mb-1">USDT Range</div>
                    <div className="text-sm text-[#cfd3d6]">{plan.usdtMin} - {plan.usdtMax}</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                  <div>
                    <div className="text-xs text-[#a9b0b6] mb-1">Lock Period</div>
                    <div className="text-sm text-[#cfd3d6]">{plan.lockPeriod}</div>
                  </div>
                  <div>
                    <div className="text-xs text-[#a9b0b6] mb-1">Withdrawal</div>
                    <div className="text-sm text-[#cfd3d6]">{plan.withdrawal}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Features Grid */}
        <div className="mt-10 sm:mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[
            { title: 'Fixed Returns', desc: 'Guaranteed daily ROI based on your plan', Icon: TrendingUp },
            { title: 'Daily Payouts', desc: 'Receive 1 withdrawal per day automatically', Icon: Wallet },
            { title: 'Flexible Lock-in', desc: 'Choose deposit periods up to 1 year', Icon: Lock },
            { title: 'USDT & INR', desc: 'Invest in both cryptocurrencies and fiat', Icon: ArrowLeftRight },
          ].map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5 sm:p-6 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_20px_rgba(0,255,179,0.3)] cursor-pointer group"
            >
              <div className="mb-3 text-[#00FFB3] group-hover:scale-110 transition-transform">
                <feature.Icon size={36} strokeWidth={1.5} className="sm:w-10 sm:h-10" />
              </div>
              <div className="text-sm sm:text-base font-semibold text-[#E0E0E0] mb-2">{feature.title}</div>
              <div className="text-xs sm:text-sm text-[#a9b0b6]">{feature.desc}</div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-10 sm:mt-12 text-center">
          <button className="rounded-xl bg-[#00FFB3] px-6 sm:px-8 py-3 sm:py-4 text-[#0A0F1E] font-semibold text-base sm:text-lg shadow-[0_10px_30px_-10px_rgba(0,255,179,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)] transition-shadow w-full sm:w-auto">
            Start Your Investment Today
          </button>
        </div>
      </div>
    </section>
  )
}

export default InvestmentPlans


