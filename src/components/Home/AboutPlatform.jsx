import React from 'react'

const AboutPlatform = () => {
  return (
    <section id="about" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-14 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_80%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/3 right-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            Why NeonTether Invest?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Visuals: crisp hero composition - NOW ON LEFT */}
          <div className="md:col-span-6">
            <div className="relative mx-auto w-full max-w-xl">
              {/* glow */}
              <div className="pointer-events-none absolute -inset-8 rounded-[32px] bg-[radial-gradient(600px_300px_at_70%_20%,rgba(0,255,179,0.15),transparent_60%)]" />

              {/* base card */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_80px_rgba(30,144,255,0.15)]">
                <img
                  src="https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1920&auto=format&fit=crop"
                  alt="Financial analytics dashboard"
                  className="h-full w-full object-cover brightness-[1.18] contrast-[1.08]"
                  loading="lazy"
                />
                {/* lighten without changing palette */}
                <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-90 bg-[radial-gradient(900px_500px_at_60%_50%,rgba(255,255,255,0.14),transparent_60%)]" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0F1E]/25 via-transparent to-transparent" />
              </div>

              {/* floating badge */}
              <div className="absolute top-4 left-4">
                <div className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-[#cfd3d6]">
                  Audited • On-chain • 2FA
                </div>
              </div>
            </div>
          </div>

          {/* Copy - NOW ON RIGHT */}
          <div className="md:col-span-6">
            <p className="text-[#cfd3d6] text-sm sm:text-base leading-relaxed">
              NeonTether Invest combines institutional-grade DeFi strategies with user-friendly accessibility. Our platform leverages automated market making, yield farming, and algorithmic trading to generate consistent returns while maintaining the highest security standards.
            </p>
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {[
                { t: 'Audited strategies', d: 'Smart contracts verified by leading security firms' },
                { t: 'Cold storage', d: '95% of funds secured in multi-sig wallets' },
                { t: 'Instant payouts', d: 'Withdraw anytime with zero lock-in periods' },
                { t: 'On-chain telemetry', d: 'Full transparency with blockchain verification' },
              ].map((b) => (
                <div key={b.t} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-4 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_20px_rgba(0,255,179,0.3)] cursor-pointer">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#00FFB3] shadow-[0_0_10px_#00FFB3]" />
                  <div>
                    <div className="text-sm font-semibold">{b.t}</div>
                    <div className="text-xs text-[#a9b0b6] mt-1">{b.d}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Counters */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: 'Total Investors', value: '12,450+' },
                { label: 'Active ROI', value: '$2.3M' },
                { label: 'ROI Paid', value: '$1.1M' },
                { label: 'Countries', value: '42' },
              ].map((c) => (
                <div key={c.label} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 text-center transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/50 hover:shadow-[0_0_25px_rgba(0,255,179,0.4)] hover:scale-105 cursor-pointer">
                  <div className="text-lg sm:text-2xl font-semibold text-[#00FFB3]">{c.value}</div>
                  <div className="text-xs sm:text-sm text-[#cfd3d6] mt-1">{c.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPlatform


