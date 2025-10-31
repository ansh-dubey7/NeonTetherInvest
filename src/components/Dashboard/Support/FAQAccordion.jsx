import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown } from 'lucide-react'

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How do I deposit USDT?',
      answer: 'To deposit USDT: 1) Go to the Deposit page from your dashboard. 2) Select USDT as your deposit method. 3) Choose the network (TRC20 recommended for lower fees). 4) Copy the wallet address or scan the QR code. 5) Send USDT from your wallet to the provided address. 6) Your deposit will reflect within 5-10 minutes after network confirmation.'
    },
    {
      question: 'When will my ROI reflect?',
      answer: 'ROI (Return on Investment) is calculated daily at 00:00 UTC and credited to your account within 1 hour. The ROI percentage depends on your investment plan tier. You can view your daily ROI in the Dashboard under "Today\'s Earnings". ROI accumulates in your Main Wallet and can be withdrawn anytime after meeting the minimum withdrawal threshold.'
    },
    {
      question: 'How can I withdraw funds?',
      answer: 'To withdraw funds: 1) Navigate to the Withdraw page. 2) Select your wallet (Main or Bonus). 3) Choose withdrawal method (Bank Transfer or USDT). 4) Enter the amount (must meet minimum threshold). 5) Confirm your withdrawal details. 6) Submit the request. Withdrawals are processed within 24-48 hours. You\'ll receive a confirmation email once processed.'
    },
    {
      question: 'What are the minimum deposit and withdrawal amounts?',
      answer: 'Minimum deposit: ₹500 or 10 USDT. Minimum withdrawal: ₹1,000 or 20 USDT. There is no maximum limit for deposits. Maximum withdrawal depends on your account verification level. Unverified accounts have a daily limit of ₹50,000, while verified accounts can withdraw up to ₹5,00,000 per day.'
    },
    {
      question: 'How does the referral program work?',
      answer: 'Earn bonuses when your referrals invest: 1) Share your unique referral link. 2) When someone signs up and makes a deposit, you earn a commission based on their investment tier (1%-10%). 3) Bonuses are credited to your Bonus Wallet within 24 hours. 4) You also earn 1 free spin for each referral deposit. 5) There\'s no limit to how many people you can refer!'
    },
    {
      question: 'Is my investment secure?',
      answer: 'Yes, your investment is secure. We use: 1) Bank-grade encryption for all transactions. 2) Two-factor authentication (2FA) for account security. 3) Cold storage for majority of funds. 4) Regular security audits. 5) KYC verification to prevent fraud. 6) Licensed and regulated operations. Your funds are segregated and protected according to financial regulations.'
    },
    {
      question: 'How long does KYC verification take?',
      answer: 'KYC verification typically takes 24-48 hours. To ensure quick approval: 1) Upload clear, unedited photos of your documents. 2) Ensure all corners and text are visible. 3) Documents must be valid and not expired. 4) Name on documents must match your registered name. Common reasons for rejection: blurry images, expired documents, name mismatch, or edited photos.'
    },
    {
      question: 'Can I cancel a withdrawal request?',
      answer: 'Yes, you can cancel a withdrawal request if it\'s still in "Pending" status. Once the status changes to "Processing" or "Approved", cancellation is not possible. To cancel: 1) Go to Withdrawal History. 2) Find the pending withdrawal. 3) Click "Cancel Request". 4) Confirm cancellation. The amount will be returned to your wallet immediately.'
    }
  ]

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#FF6B9D]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FFB3] via-[#1E90FF] to-[#FF6B9D] opacity-30" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#1E90FF]">
            <HelpCircle size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Frequently Asked Questions</h2>
            <p className="text-sm text-[#a9b0b6]">Quick answers to common questions</p>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-2xl border transition-all ${
                openIndex === index
                  ? 'border-[#00FFB3]/40 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              {/* Question */}
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full p-5 flex items-center justify-between gap-3 text-left hover:bg-white/5 transition-colors rounded-2xl"
              >
                <span className="text-base font-semibold text-[#E0E0E0]">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={20} className={openIndex === index ? 'text-[#00FFB3]' : 'text-[#a9b0b6]'} />
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <div className="pt-3 border-t border-white/10">
                        <p className="text-sm text-[#cfd3d6] leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 p-4 rounded-xl border border-[#1E90FF]/20 bg-[#1E90FF]/5 text-center">
          <p className="text-sm text-[#cfd3d6]">
            Can't find what you're looking for?{' '}
            <button className="text-[#00FFB3] font-semibold hover:underline">
              Contact Support
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default FAQAccordion
