import React from 'react'
import { MessageCircle, Mail, Send, Headphones, Clock, MapPin } from 'lucide-react'

const ContactCTA = () => {
  const contactChannels = [
    {
      name: 'Telegram',
      description: 'Join our community for instant support and updates',
      icon: Send,
      link: 'https://t.me/neontether',
      color: 'from-[#0088cc] to-[#006699]',
      hoverColor: 'hover:shadow-[0_0_30px_rgba(0,136,204,0.4)]',
      available: '24/7 Support'
    },
    {
      name: 'WhatsApp',
      description: 'Chat with our support team directly',
      icon: MessageCircle,
      link: 'https://wa.me/1234567890',
      color: 'from-[#25D366] to-[#128C7E]',
      hoverColor: 'hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]',
      available: '24/7 Support'
    },
    {
      name: 'Email Support',
      description: 'Send us your queries and get detailed responses',
      icon: Mail,
      link: 'mailto:support@neontether.com',
      color: 'from-[#00FFB3] to-[#1E90FF]',
      hoverColor: 'hover:shadow-[0_0_30px_rgba(0,255,179,0.4)]',
      available: 'Response within 2 hours'
    }
  ]

  const supportFeatures = [
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock assistance'
    },
    {
      icon: Clock,
      title: 'Quick Response',
      description: 'Average response time: 5 mins'
    },
    {
      icon: MapPin,
      title: 'Global Team',
      description: 'Support in multiple languages'
    }
  ]

  return (
    <section id="contact" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            Get In Touch
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Have questions or need assistance? Our dedicated support team is here to help you 24/7 across multiple platforms.
          </p>
        </div>

        {/* Contact Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactChannels.map((channel) => (
            <a
              key={channel.name}
              href={channel.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 hover:border-[#00FFB3]/40 ${channel.hoverColor} hover:scale-105 cursor-pointer`}
            >
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${channel.color} mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                <channel.icon size={32} className="text-white" />
              </div>

              {/* Channel Name */}
              <h3 className="text-xl font-semibold text-[#E0E0E0] mb-2 group-hover:text-[#00FFB3] transition-colors">
                {channel.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#a9b0b6] leading-relaxed mb-4">
                {channel.description}
              </p>

              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-[#00FFB3] animate-pulse" />
                <span className="text-xs text-[#cfd3d6]">{channel.available}</span>
              </div>

              {/* Hover Arrow */}
              <div className="mt-4 flex items-center gap-2 text-sm text-[#00FFB3] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Connect Now</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ContactCTA


