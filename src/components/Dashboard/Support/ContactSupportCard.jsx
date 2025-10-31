import React from 'react'
import { motion } from 'framer-motion'
import { Send, MessageCircle, Mail } from 'lucide-react'

const ContactSupportCard = () => {
  const contacts = [
    {
      name: 'Telegram Support',
      description: 'Chat with our team instantly',
      icon: Send,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      bgColor: 'bg-[#00FFB3]/10',
      borderColor: 'border-[#00FFB3]/20',
      action: 'Open Telegram Chat',
      link: 'https://t.me/neontether_support'
    },
    {
      name: 'WhatsApp Support',
      description: 'Quick response on WhatsApp',
      icon: MessageCircle,
      color: 'from-[#1E90FF] to-[#1565C0]',
      bgColor: 'bg-[#1E90FF]/10',
      borderColor: 'border-[#1E90FF]/20',
      action: 'Contact via WhatsApp',
      link: 'https://wa.me/1234567890'
    },
    {
      name: 'Email Support',
      description: 'Send us a detailed message',
      icon: Mail,
      color: 'from-[#FFD700] to-[#FFA500]',
      bgColor: 'bg-[#FFD700]/10',
      borderColor: 'border-[#FFD700]/20',
      action: 'Email Support',
      link: 'mailto:support@neontether.com'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Direct Contact</h2>
          <p className="text-sm text-[#a9b0b6]">Reach out to our support team through your preferred channel</p>
        </div>

        {/* Contact Buttons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {contacts.map((contact, index) => {
            const Icon = contact.icon
            return (
              <motion.a
                key={contact.name}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`block rounded-2xl border ${contact.borderColor} ${contact.bgColor} backdrop-blur-xl p-5 relative overflow-hidden group cursor-pointer`}
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                
                <div className="relative text-center">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${contact.color} shadow-lg mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className="text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-base font-semibold text-[#E0E0E0] mb-1">{contact.name}</h3>
                  <p className="text-xs text-[#a9b0b6] mb-3">{contact.description}</p>

                  {/* Action Button */}
                  <div className={`inline-flex px-4 py-2 rounded-lg bg-gradient-to-r ${contact.color} text-white text-sm font-semibold shadow-lg group-hover:shadow-xl transition-shadow`}>
                    {contact.action}
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>

        {/* Info Banner */}
        <div className="mt-6 p-4 rounded-xl border border-[#00FFB3]/20 bg-[#00FFB3]/5">
          <p className="text-sm text-[#cfd3d6] text-center">
            <span className="text-[#00FFB3] font-semibold">24/7 Support:</span> Our team is available round the clock to assist you with any queries or concerns.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ContactSupportCard
