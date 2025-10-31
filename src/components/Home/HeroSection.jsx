import React, { useEffect, useRef } from 'react'
import heroTrade from '../../assets/herotrade.mp4'

const HeroSection = () => {
  const videoRef = useRef(null)

  useEffect(() => {
    const videoEl = videoRef.current
    if (!videoEl) return
    const setRate = () => {
      try {
        videoEl.playbackRate = 0.45
      } catch {}
    }
    setRate()
    videoEl.addEventListener('loadedmetadata', setRate)
    return () => videoEl.removeEventListener('loadedmetadata', setRate)
  }, [])

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-[#0A0F1E] text-[#E0E0E0]">
      {/* Background trading video (10s loop) */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover brightness-[1.15] contrast-[1.1]"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="https://images.unsplash.com/photo-1640340434855-44cce9bf137c?q=80&w=1600&auto=format&fit=crop"
      >
        {/* Primary local asset */}
        <source src={heroTrade} type="video/mp4" />
        {/* Fallbacks */}
        <source src="https://cdn.coverr.co/videos/coverr-trading-screen-graphs-7371/1080p.mp4" type="video/mp4" />
        <source src="https://cdn.coverr.co/videos/coverr-stock-market-data-5845/1080p.mp4" type="video/mp4" />
      </video>

      {/* Dark and neon gradient overlays for readability */}
      <div className="absolute inset-0 bg-[#0A0F1E]/50" />
      {/* Soft light boost without changing palette */}
      <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-90 bg-[radial-gradient(1400px_700px_at_50%_60%,rgba(255,255,255,0.12),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,179,0.12),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(30,144,255,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute -inset-[10%] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(255,255,255,0.05),transparent_50%)] animate-[spin_60s_linear_infinite]" />

      {/* Content */}
      <div className="relative z-10 mx-auto grid h-full max-w-7xl grid-cols-1 items-center px-6 md:grid-cols-12">
        {/* Left narrative */}
        <div className="col-span-12 md:col-span-7 flex flex-col items-start justify-center py-10 md:py-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-[#cfd3d6]">
            <span className="h-2 w-2 rounded-full bg-[#00FFB3] shadow-[0_0_10px_#00FFB3]" />
            Earn up to 2.5% daily ROI
          </div>

          <h1 className="mt-4 text-left text-[34px] sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
            Elite USDT investing for serious growth
            <span className="block bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] bg-clip-text text-transparent">
              Transparent. Secure. Scalable.
            </span>
          </h1>

          <p className="mt-3 max-w-2xl text-left text-sm sm:text-base text-[#cfd3d6]">
            Compound consistently with audited strategies, on-chain reporting, and instant withdrawals.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button className="rounded-xl bg-[#00FFB3] px-6 py-3 text-[#0A0F1E] font-semibold shadow-[0_10px_30px_-10px_rgba(0,255,179,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)] transition-shadow">
              Start Investing Now
            </button>
            <button className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-[#E0E0E0] hover:bg-white/10 transition-colors">
              View Plans
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { k: 'Avg. Daily ROI', v: '1–2.5%' },
              { k: 'On-time Payouts', v: '99.9%' },
              { k: 'Security Score', v: 'A+' },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-left">
                <div className="text-[#E0E0E0] text-base font-semibold">{s.v}</div>
                <div className="text-[11px] text-[#a9b0b6] mt-0.5">{s.k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right feature card with premium styling */}
        <div className="col-span-12 md:col-span-5 mt-10 md:mt-0 md:pl-6">
          <div className="relative w-full rounded-[28px] p-[1px] bg-gradient-to-tr from-[#00FFB3] via-transparent to-[#1E90FF]/60">
            <div className="relative rounded-[27px] border border-white/10 bg-[#0A0F1E]/60 backdrop-blur-2xl p-6 shadow-[0_20px_80px_-30px_rgba(30,144,255,0.45)]">
              <div className="text-xs text-[#9aa3ab]">Alpha Strategy Snapshot</div>
              <div className="mt-3 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-[#00FFB3] shadow-[0_0_10px_#00FFB3]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0]">Stablecoin Yield</div>
                    <div className="text-[12px] text-[#a9b0b6]">Risk-managed liquidity provisioning across top AMMs</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-[#1E90FF] shadow-[0_0_10px_#1E90FF]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0]">Market-Neutral</div>
                    <div className="text-[12px] text-[#a9b0b6]">Delta-hedged basis trades for consistent carry</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-[#7C9EFF]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E0E0E0]">Quant Signals</div>
                    <div className="text-[12px] text-[#a9b0b6]">On-chain momentum and mean-reversion models</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[11px] text-[#9aa3ab]">Sharpe</div>
                  <div className="text-lg font-semibold text-[#00FFB3]">1.8</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                  <div className="text-[11px] text-[#9aa3ab]">Max DD</div>
                  <div className="text-lg font-semibold text-[#00FFB3]">-2.1%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glass top gradient border */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  )
}

export default HeroSection


