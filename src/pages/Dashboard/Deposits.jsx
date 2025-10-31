import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Shield, Zap } from 'lucide-react'
import DepositInfoCard from '../../components/Dashboard/Deposits/DepositInfoCard'
import DepositForm from '../../components/Dashboard/Deposits/DepositForm'
import DepositStatusCard from '../../components/Dashboard/Deposits/DepositStatusCard'
import DepositStats from '../../components/Dashboard/Deposits/DepositStats'
import DepositHistory from '../../components/Dashboard/Deposits/DepositHistory'

const Deposits = () => {
  const investmentPlans = [
    {
      name: 'Basic Plan',
      minAmount: '₹500',
      maxAmount: '₹9,999',
      dailyROI: '1%',
      duration: '365 Days',
      color: 'from-[#00FFB3] to-[#00CC8E]',
      icon: Sparkles,
      features: ['Daily ROI payout', 'Flexible withdrawal', 'Email support']
    },
    {
      name: 'Standard Plan',
      minAmount: '₹10,000',
      maxAmount: '₹24,999',
      dailyROI: '1.5%',
      duration: '365 Days',
      color: 'from-[#1E90FF] to-[#1565C0]',
      icon: TrendingUp,
      popular: true,
      features: ['Daily ROI payout', 'Priority withdrawal', 'Priority support', 'Bonus rewards']
    },
    {
      name: 'Premium Plan',
      minAmount: '₹25,000',
      maxAmount: '₹49,999',
      dailyROI: '2%',
      duration: '365 Days',
      color: 'from-[#FFD700] to-[#FFA500]',
      icon: Shield,
      features: ['Daily ROI payout', 'Instant withdrawal', 'Dedicated support', 'Exclusive bonuses', 'Referral boost']
    },
    {
      name: 'Elite Plan',
      minAmount: '₹50,000',
      maxAmount: 'Unlimited',
      dailyROI: '2.5%',
      duration: '365 Days',
      color: 'from-[#FF6B9D] to-[#C44569]',
      icon: Zap,
      features: ['Highest daily ROI', 'Instant withdrawal', 'VIP support 24/7', 'Premium bonuses', 'Max referral rewards', 'Early access to features']
    }
  ]

  return (
    <div className="space-y-8">
      {/* Page Header with Gradient */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#00FFB3]/10 via-[#1E90FF]/5 to-transparent backdrop-blur-xl p-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,179,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(30,144,255,0.12),transparent_50%)]" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-[#00FFB3] to-[#00CC8E] shadow-[0_0_30px_rgba(0,255,179,0.4)]">
              <TrendingUp size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] bg-clip-text text-transparent">
                Make a Deposit
              </h1>
              <p className="text-[#cfd3d6] text-lg mt-1">
                Fund your account and start earning guaranteed daily returns
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="p-2 rounded-lg bg-[#00FFB3]/20">
                <Shield size={20} className="text-[#00FFB3]" />
              </div>
              <div>
                <p className="text-xs text-[#a9b0b6]">Secure Platform</p>
                <p className="text-sm font-semibold text-[#E0E0E0]">100% Safe</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="p-2 rounded-lg bg-[#1E90FF]/20">
                <Zap size={20} className="text-[#1E90FF]" />
              </div>
              <div>
                <p className="text-xs text-[#a9b0b6]">Quick Processing</p>
                <p className="text-sm font-semibold text-[#E0E0E0]">10-30 Minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="p-2 rounded-lg bg-[#FFD700]/20">
                <Sparkles size={20} className="text-[#FFD700]" />
              </div>
              <div>
                <p className="text-xs text-[#a9b0b6]">Daily Returns</p>
                <p className="text-sm font-semibold text-[#E0E0E0]">Up to 2.5%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Investment Plans Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#E0E0E0] mb-2">Investment Plans</h2>
          <p className="text-[#a9b0b6]">Choose the plan that suits your investment goals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {investmentPlans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-5 overflow-hidden group cursor-pointer ${
                  plan.popular ? 'ring-2 ring-[#00FFB3]/40' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#00FFB3] text-[#0A0F1E] text-xs font-bold">
                    POPULAR
                  </div>
                )}
                
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${plan.color} mb-4 shadow-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#E0E0E0] mb-2">{plan.name}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-[#a9b0b6]">Investment Range</span>
                    </div>
                    <div className="text-sm font-semibold text-[#E0E0E0]">
                      {plan.minAmount} - {plan.maxAmount}
                    </div>
                    
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xs text-[#a9b0b6]">Daily ROI</span>
                      <span className={`text-2xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                        {plan.dailyROI}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-[#a9b0b6]">Duration</span>
                      <span className="text-sm font-semibold text-[#E0E0E0]">{plan.duration}</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#cfd3d6]">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${plan.color}`} />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Deposit Form Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 space-y-6">
          <DepositInfoCard />
          <DepositForm />
        </div>
        <div>
          <DepositStatusCard />
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <DepositStats />
      </motion.div>

      {/* History Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <DepositHistory />
      </motion.div>
    </div>
  )
}

export default Deposits
