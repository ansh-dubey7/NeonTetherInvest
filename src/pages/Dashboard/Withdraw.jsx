import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Shield, Clock, AlertCircle } from 'lucide-react'
import WithdrawForm from '../../components/Dashboard/Withdraw/WithdrawForm'
import WithdrawHistory from '../../components/Dashboard/Withdraw/WithdrawHistory'
import WithdrawSummary from '../../components/Dashboard/Withdraw/WithdrawSummary'

const Withdraw = () => {
  return (
    <div className="space-y-8">
      {/* Page Header with Gradient */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#FF6B9D]/10 via-[#1E90FF]/5 to-transparent backdrop-blur-xl p-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,107,157,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(30,144,255,0.12),transparent_50%)]" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B9D] to-[#C44569] shadow-[0_0_30px_rgba(255,107,157,0.4)]">
              <ArrowUpRight size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#FF6B9D] to-[#1E90FF] bg-clip-text text-transparent">
                Withdraw Funds
              </h1>
              <p className="text-[#cfd3d6] text-lg mt-1">
                Cash out your earnings securely and instantly
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="p-2 rounded-lg bg-[#00FFB3]/20">
                <Shield size={20} className="text-[#00FFB3]" />
              </div>
              <div>
                <p className="text-xs text-[#a9b0b6]">Secure Transfer</p>
                <p className="text-sm font-semibold text-[#E0E0E0]">Bank Grade Security</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="p-2 rounded-lg bg-[#1E90FF]/20">
                <Clock size={20} className="text-[#1E90FF]" />
              </div>
              <div>
                <p className="text-xs text-[#a9b0b6]">Processing Time</p>
                <p className="text-sm font-semibold text-[#E0E0E0]">24-48 Hours</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="p-2 rounded-lg bg-[#FF6B9D]/20">
                <AlertCircle size={20} className="text-[#FF6B9D]" />
              </div>
              <div>
                <p className="text-xs text-[#a9b0b6]">Daily Limit</p>
                <p className="text-sm font-semibold text-[#E0E0E0]">1 Withdrawal/Day</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Important Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5"
      >
        <div className="flex gap-3">
          <AlertCircle size={20} className="text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-[#cfd3d6] space-y-1">
            <p className="font-semibold text-[#E0E0E0]">Important Withdrawal Guidelines:</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Only <span className="text-yellow-400 font-semibold">1 withdrawal per day</span> is allowed</li>
              <li>Minimum withdrawal: <span className="text-[#00FFB3] font-semibold">₹500</span></li>
              <li>Bank transfers take 24-48 hours, USDT transfers are instant after approval</li>
              <li>Ensure your payment details are correct before submitting</li>
              <li>Withdrawals are processed after admin verification</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Main Content: Form + Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2">
          <WithdrawForm />
        </div>
        <div>
          <WithdrawSummary />
        </div>
      </motion.div>

      {/* Withdrawal History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <WithdrawHistory />
      </motion.div>
    </div>
  )
}

export default Withdraw
