import React from 'react'
import { Star, Quote, TrendingUp, Award, CheckCircle } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Premium Investor',
      location: 'Mumbai, India',
      investment: '₹45,000',
      duration: '6 months',
      quote: 'NeonTether Invest has completely transformed my passive income strategy. The daily ROI is consistent, and I\'ve never experienced any delays in withdrawals. The platform\'s transparency and professional support team make it stand out from other investment platforms.',
      rating: 5,
      avatar: 'RK',
      color: 'from-[#00FFB3] to-[#00CC8E]',
      verified: true
    },
    {
      name: 'Priya Sharma',
      role: 'Elite Investor',
      location: 'Delhi, India',
      investment: '₹75,000',
      duration: '8 months',
      quote: 'I was skeptical at first, but the referral program and spin rewards are amazing! I\'ve earned over ₹12,000 in referral bonuses alone. The Elite plan gives me 2.5% daily ROI, and the returns have been exactly as promised. Highly recommended!',
      rating: 5,
      avatar: 'PS',
      color: 'from-[#1E90FF] to-[#1565C0]',
      verified: true
    },
    {
      name: 'Michael Anderson',
      role: 'Standard Investor',
      location: 'Singapore',
      investment: '15,000 USDT',
      duration: '4 months',
      quote: 'As someone who has tried multiple crypto investment platforms, NeonTether stands out for its clean UI and reliable payouts. The 1.5% daily ROI on my Standard plan has been consistent, and I love the transparency of the live statistics dashboard.',
      rating: 5,
      avatar: 'MA',
      color: 'from-[#FFD700] to-[#FFA500]',
      verified: true
    }
  ]

  const stats = [
    { label: 'Average Rating', value: '4.9/5', icon: Star },
    { label: 'Total Reviews', value: '2,450+', icon: Quote },
    { label: 'Success Rate', value: '98.5%', icon: TrendingUp },
    { label: 'Verified Users', value: '12,100+', icon: Award },
  ]

  return (
    <section id="testimonials" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            What Investors Say
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Real stories from our growing community of successful investors. Hear directly from those who have experienced consistent returns and exceptional service.
          </p>
        </div>

        {/* Trust Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 text-center transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_25px_rgba(0,255,179,0.3)] hover:scale-105 cursor-pointer"
            >
              <div className="flex justify-center mb-2">
                <stat.icon size={24} className="text-[#00FFB3]" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-[#E0E0E0] mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-[#a9b0b6]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 hover:shadow-[0_0_25px_rgba(0,255,179,0.3)] cursor-pointer group"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote size={32} className="text-[#00FFB3]/30" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-[#cfd3d6] leading-relaxed mb-6 line-clamp-6">
                "{testimonial.quote}"
              </p>

              {/* Investment Details */}
              <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-white/10">
                <div>
                  <div className="text-xs text-[#a9b0b6] mb-1">Investment</div>
                  <div className="text-sm font-semibold text-[#00FFB3]">{testimonial.investment}</div>
                </div>
                <div>
                  <div className="text-xs text-[#a9b0b6] mb-1">Duration</div>
                  <div className="text-sm font-semibold text-[#E0E0E0]">{testimonial.duration}</div>
                </div>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {testimonial.avatar}
                </div>

                {/* Name and Role */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="font-semibold text-[#E0E0E0] truncate">
                      {testimonial.name}
                    </div>
                    {testimonial.verified && (
                      <CheckCircle size={14} className="text-[#00FFB3] flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-[#a9b0b6]">{testimonial.role}</div>
                  <div className="text-xs text-[#a9b0b6]">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials


