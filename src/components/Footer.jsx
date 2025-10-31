import React from 'react'

const Footer = () => {
  return (
    <footer id="footer" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] border-t border-white/10">
      {/* Gradient line at top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00FFB3]/30 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Top Section: Logo and Description */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#00FFB3] to-[#1E90FF] shadow-lg" />
            <div className="text-xl font-semibold">NeonTether Invest</div>
          </div>
          <p className="text-sm text-[#cfd3d6] max-w-md">
            Premium USDT ROI platform with trust at its core. Secure investments, transparent returns, and 24/7 support.
          </p>
        </div>

        {/* Middle Section: Quick Links (Horizontal) */}
        <div className="flex flex-col items-center mb-8">
          <div className="font-semibold text-sm mb-3 text-[#E0E0E0]">Quick Links</div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#cfd3d6]">
            <a href="#hero" className="hover:text-[#00FFB3] transition-colors">Home</a>
            <span className="text-white/20">•</span>
            <a href="#about" className="hover:text-[#00FFB3] transition-colors">About</a>
            <span className="text-white/20">•</span>
            <a href="#plans" className="hover:text-[#00FFB3] transition-colors">Investment Plans</a>
            <span className="text-white/20">•</span>
            <a href="#referral" className="hover:text-[#00FFB3] transition-colors">Referral</a>
            <span className="text-white/20">•</span>
            <a href="#how-it-works" className="hover:text-[#00FFB3] transition-colors">How It Works</a>
            <span className="text-white/20">•</span>
            <a href="#stats" className="hover:text-[#00FFB3] transition-colors">Statistics</a>
            <span className="text-white/20">•</span>
            <a href="#faq" className="hover:text-[#00FFB3] transition-colors">FAQ</a>
            <span className="text-white/20">•</span>
            <a href="#contact" className="hover:text-[#00FFB3] transition-colors">Contact</a>
          </nav>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center mb-8">
          <div className="font-semibold text-sm mb-3 text-[#E0E0E0]">Follow Us</div>
          <div className="flex items-center gap-3 text-sm">
            <a 
              href="https://t.me/neontether" 
              target="_blank" 
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 hover:border-[#00FFB3]/40 transition-all"
            >
              Telegram
            </a>
            <a 
              href="#" 
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 hover:border-[#00FFB3]/40 transition-all"
            >
              Twitter
            </a>
            <a 
              href="#" 
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 hover:border-[#00FFB3]/40 transition-all"
            >
              YouTube
            </a>
          </div>
        </div>

        {/* Bottom Section: Copyright (Centered) */}
        <div className="pt-6 border-t border-white/10">
          <p className="text-center text-xs text-[#a9b0b6]">
            © {new Date().getFullYear()} NeonTether Invest. All rights reserved. | Built with security and transparency in mind.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer


