import React from 'react'
import { UserPlus, Wallet, TrendingUp, ArrowDownToLine, CheckCircle, Shield, ChartBar } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Create Account & Verify',
      description: 'Sign up with your email and complete KYC verification for secure access to the platform.',
      icon: UserPlus,
      features: [
        'Quick registration process',
        'Email & phone verification',
        'Secure KYC compliance',
        'Two-factor authentication'
      ],
      color: 'from-[#00FFB3] to-[#00CC8E]'
    },
    {
      number: '02',
      title: 'Deposit USDT or INR',
      description: 'Fund your account with USDT cryptocurrency or INR through multiple secure payment methods.',
      icon: Wallet,
      features: [
        'Multiple payment options',
        'Instant USDT deposits',
        'Bank transfer for INR',
        'Secure wallet integration'
      ],
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    {
      number: '03',
      title: 'Choose Investment Plan',
      description: 'Select from Basic, Standard, Premium, or Elite plans based on your investment goals and budget.',
      icon: ChartBar,
      features: [
        'Flexible plan options',
        'Daily ROI: 1% - 2.5%',
        'Lock period up to 1 year',
        'Transparent terms'
      ],
      color: 'from-[#FFD700] to-[#FFA500]'
    },
    {
      number: '04',
      title: 'Earn Daily ROI & Withdraw',
      description: 'Watch your investment grow with guaranteed daily returns and withdraw anytime to your wallet.',
      icon: TrendingUp,
      features: [
        'Daily ROI payouts',
        '1 withdrawal per day',
        'Instant processing',
        'No hidden fees'
      ],
      color: 'from-[#00FFB3] to-[#1E90FF]'
    }
  ]

  return (
    <section id="how-it-works" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/3 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-8 sm:mb-8 lg:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            How It Works
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Start your investment journey in four simple steps. From account creation to earning daily returns, we've made it seamless and secure.
          </p>
        </div>

        {/* Desktop Timeline View */}
        <div className="hidden lg:block relative mb-16">
          {/* Connecting Line */}
          <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#00FFB3] via-[#1E90FF] to-[#FFD700]" />
          
          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Step Number Circle */}
                <div className={`absolute top-16 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-[#0A0F1E] font-bold text-xl shadow-[0_0_30px_rgba(0,255,179,0.4)] z-10`}>
                  {step.number}
                </div>

                {/* Step Card */}
                <div className="mt-32 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_25px_rgba(0,255,179,0.3)] cursor-pointer group">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${step.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <step.icon size={28} className="text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#E0E0E0] mb-2 group-hover:text-[#00FFB3] transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#a9b0b6] leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {step.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#cfd3d6]">
                        <CheckCircle size={14} className="text-[#00FFB3] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical View */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connecting Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 bottom-0 w-1 bg-gradient-to-b from-[#00FFB3] via-[#1E90FF] to-[#FFD700]" />
              )}

              <div className="flex gap-6">
                {/* Step Number Circle */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-[#0A0F1E] font-bold text-xl shadow-[0_0_30px_rgba(0,255,179,0.4)] z-10`}>
                  {step.number}
                </div>

                {/* Step Card */}
                <div className="flex-1 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_25px_rgba(0,255,179,0.3)]">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${step.color} mb-3`}>
                    <step.icon size={24} className="text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-semibold text-[#E0E0E0] mb-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#a9b0b6] leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {step.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#cfd3d6]">
                        <CheckCircle size={14} className="text-[#00FFB3] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-[#00FFB3]/20 bg-gradient-to-br from-[#00FFB3]/5 to-transparent p-6 sm:p-8">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
              <Shield size={32} className="text-white" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-lg sm:text-xl font-semibold text-[#E0E0E0] mb-1">
                Ready to Start Earning?
              </h4>
              <p className="text-sm text-[#cfd3d6]">
                Join thousands of investors already earning daily returns with NeonTether Invest
              </p>
            </div>
            <button className="rounded-xl bg-[#00FFB3] px-6 sm:px-8 py-3 sm:py-4 text-[#0A0F1E] font-semibold text-base sm:text-lg shadow-[0_10px_30px_-10px_rgba(0,255,179,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)] transition-shadow whitespace-nowrap">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks


