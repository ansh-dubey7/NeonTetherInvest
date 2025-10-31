import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl">
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#00FFB3] to-[#1E90FF]" />
            <span className="text-[#E0E0E0] font-semibold">NeonTether Invest</span>
          </Link>

          <button
            className="md:hidden rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[#E0E0E0]"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>

          <div className="hidden md:flex items-center gap-6 text-sm text-[#cfd3d6]">
            <a href="#hero" className="hover:text-[#00FFB3]">Home</a>
            <a href="#about" className="hover:text-[#00FFB3]">About</a>
            <a href="#plans" className="hover:text-[#00FFB3]">Plans</a>
            <a href="#referral" className="hover:text-[#00FFB3]">Referral</a>
            <a href="#contact" className="hover:text-[#00FFB3]">Support</a>
            <div className="ml-2 flex items-center gap-2">
              <Link to="/login" className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[#E0E0E0] hover:bg-white/10 transition-colors">
                Log in
              </Link>
              <Link to="/signup" className="rounded-xl bg-[#00FFB3] px-4 py-2 text-[#0A0F1E] font-semibold shadow-[0_10px_30px_-10px_rgba(0,255,179,0.6)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)] transition-shadow">
                Start Investing
              </Link>
            </div>
          </div>
        </nav>

        {open && (
          <div className="md:hidden mx-auto max-w-7xl px-6 pb-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 text-sm text-[#cfd3d6]">
              <div className="grid gap-2">
                <a href="#hero" onClick={() => setOpen(false)} className="hover:text-[#00FFB3]">Home</a>
                <a href="#about" onClick={() => setOpen(false)} className="hover:text-[#00FFB3]">About</a>
                <a href="#plans" onClick={() => setOpen(false)} className="hover:text-[#00FFB3]">Plans</a>
                <a href="#referral" onClick={() => setOpen(false)} className="hover:text-[#00FFB3]">Referral</a>
                <a href="#contact" onClick={() => setOpen(false)} className="hover:text-[#00FFB3]">Support</a>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Link 
                  to="/login" 
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[#E0E0E0] hover:bg-white/10 transition-colors text-center"
                >
                  Log in
                </Link>
                <Link 
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl bg-[#00FFB3] px-4 py-2 text-[#0A0F1E] font-semibold hover:shadow-[0_10px_30px_-10px_rgba(0,255,179,0.8)] transition-shadow text-center"
                >
                  Start
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar


