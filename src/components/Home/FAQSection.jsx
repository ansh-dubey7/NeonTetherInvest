import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How do I start investing on NeonTether Invest?',
      answer: 'Getting started is simple! First, create your account by signing up with your email. Complete the KYC verification process for security. Then, deposit USDT cryptocurrency or INR through our secure payment gateway. Finally, choose an investment plan (Basic, Standard, Premium, or Elite) that matches your budget and goals. Your daily ROI will start accruing immediately after your investment is confirmed.'
    },
    {
      question: 'What are the different investment plans and their returns?',
      answer: 'We offer 4 investment plans: Basic Plan (₹500-₹10,000 or 10-5,000 USDT) with 1% daily ROI, Standard Plan (₹10,001-₹25,000 or 5,001-25,000 USDT) with 1.5% daily ROI, Premium Plan (₹25,001-₹50,000 or 25,001-50,000 USDT) with 2% daily ROI, and Elite Plan (₹50,001+ or 50,001+ USDT) with 2.5% daily ROI. All plans have a lock period of up to 1 year with 1 daily payout withdrawal option.'
    },
    {
      question: 'How does the referral program work?',
      answer: 'Our referral program rewards you with bonuses based on your referral\'s deposit amount, not their ROI. You earn: L1 (Elite Plan) - 10% bonus, L2 (Premium Plan) - 5% bonus, L3 (Standard Plan) - 2.5% bonus, and L4 (Basic Plan) - 1% bonus. All referral bonuses are credited directly to your Bonus Wallet. Plus, you get 1 free spin on our Spin & Win wheel for every referral deposit, where you can win USDT rewards, ROI boosters, and bonus multipliers!'
    },
    {
      question: 'How and when can I withdraw my funds?',
      answer: 'Withdrawals are processed instantly and available once per day. You can withdraw your ROI earnings, principal amount (after lock period), and referral bonuses directly to your wallet. Simply navigate to the withdrawal section in your dashboard, enter the amount, and confirm. The funds will be transferred to your registered wallet address immediately. There are no hidden fees, and all transactions are transparent and recorded on the blockchain.'
    },
    {
      question: 'Is my investment safe and secure?',
      answer: 'Absolutely! We prioritize security with multiple layers of protection. All funds are stored in secure, audited smart contracts with transparent on-chain records. We implement industry-standard encryption, two-factor authentication (2FA), and regular security audits. KYC verification ensures platform integrity. Our live statistics dashboard provides complete transparency of all platform activities. We follow best practices in cryptocurrency security and have a dedicated support team monitoring all transactions 24/7.'
    },
    {
      question: 'What is the Spin & Win feature and how do I earn spins?',
      answer: 'The Spin & Win is an exciting reward system where you can win additional prizes! You earn 1 free spin for every referral deposit made through your referral link. The wheel includes rewards like 2 USDT, 5 USDT, 10 USDT, 15 USDT, ROI Booster (+0.5% daily ROI for 7 days), and 5% Bonus Multiplier (extra on your next referral bonus). Simply click the "Spin to Win" button when you have available spins, and watch the wheel determine your prize. All winnings are credited instantly to your account!'
    }
  ]

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative w-full bg-[#0A0F1E] text-[#E0E0E0] py-12 sm:py-16 lg:py-24 overflow-hidden">
      {/* Multiple gradient overlays for depth and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(0,255,179,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_70%,rgba(30,144,255,0.10),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)]" />
      
      {/* Animated gradient orbs for dynamic lighting */}
      <div className="pointer-events-none absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-[#00FFB3]/10 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/3 left-1/4 h-80 w-80 rounded-full bg-[#1E90FF]/8 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading at Top */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] mb-4">
            <HelpCircle size={32} className="text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight px-4">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 sm:mt-4 text-[#cfd3d6] text-sm sm:text-base max-w-3xl mx-auto px-4">
            Everything you need to know about investing, withdrawals, security, and rewards. Can't find your answer? Contact our support team.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                openIndex === index
                  ? 'border-[#00FFB3]/40 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_0_25px_rgba(0,255,179,0.3)]'
                  : 'border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] hover:border-white/20'
              }`}
            >
              {/* Question Button */}
              <button
                onClick={() => handleToggle(index)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left group"
              >
                <span className={`font-semibold text-sm sm:text-base transition-colors ${
                  openIndex === index ? 'text-[#00FFB3]' : 'text-[#E0E0E0] group-hover:text-[#00FFB3]'
                }`}>
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-[#00FFB3] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>

              {/* Answer with Animation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 sm:px-6 pb-4 sm:pb-5 pt-0">
                  <div className="h-px bg-gradient-to-r from-[#00FFB3]/20 via-[#00FFB3]/40 to-[#00FFB3]/20 mb-4" />
                  <p className="text-sm sm:text-base text-[#cfd3d6] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection


