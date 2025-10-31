import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, AlertCircle, CheckCircle, Loader } from 'lucide-react'
import WalletSelector from './WalletSelector'
import PaymentMethodSelector from './PaymentMethodSelector'

const WithdrawForm = () => {
  const [selectedWallet, setSelectedWallet] = useState('main')
  const [selectedMethod, setSelectedMethod] = useState('bank')
  const [selectedAddress, setSelectedAddress] = useState('bank1')
  const [amount, setAmount] = useState('')
  const [errors, setErrors] = useState({})
  const [submitStatus, setSubmitStatus] = useState(null) // 'loading' | 'success' | null

  const walletBalances = {
    main: 45250,
    bonus: 8420
  }

  const limits = {
    min: 500,
    max: 50000,
    daily: 1
  }

  const currentBalance = walletBalances[selectedWallet]

  const validateAmount = () => {
    const newErrors = {}
    const numAmount = parseFloat(amount)

    if (!amount || numAmount <= 0) {
      newErrors.amount = 'Please enter a valid amount'
    } else if (numAmount < limits.min) {
      newErrors.amount = `Minimum withdrawal is ₹${limits.min.toLocaleString()}`
    } else if (numAmount > limits.max) {
      newErrors.amount = `Maximum withdrawal is ₹${limits.max.toLocaleString()}`
    } else if (numAmount > currentBalance) {
      newErrors.amount = 'Insufficient balance'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateAmount()) {
      return
    }

    setSubmitStatus('loading')

    // Simulate API call
    setTimeout(() => {
      console.log('Withdrawal submitted:', {
        wallet: selectedWallet,
        method: selectedMethod,
        address: selectedAddress,
        amount: parseFloat(amount)
      })
      setSubmitStatus('success')

      setTimeout(() => {
        setAmount('')
        setSubmitStatus(null)
      }, 3000)
    }, 1500)
  }

  const calculateFee = () => {
    const numAmount = parseFloat(amount) || 0
    if (selectedMethod === 'bank') {
      return numAmount * 0.02 // 2% fee for bank
    } else {
      return 10 // Fixed ₹10 for USDT
    }
  }

  const fee = calculateFee()
  const netAmount = (parseFloat(amount) || 0) - fee

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B9D]/10 to-[#1E90FF]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF6B9D] to-transparent opacity-50" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#FF6B9D] to-[#C44569] shadow-[0_0_20px_rgba(255,107,157,0.4)]">
            <ArrowUpRight size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Withdrawal Request</h2>
            <p className="text-xs text-[#a9b0b6]">Fill in the details to withdraw funds</p>
          </div>
        </div>

        {submitStatus === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00FFB3]/20 mb-4">
              <CheckCircle size={32} className="text-[#00FFB3]" />
            </div>
            <h3 className="text-xl font-semibold text-[#E0E0E0] mb-2">
              Withdrawal Submitted!
            </h3>
            <p className="text-[#cfd3d6] text-sm">
              Your withdrawal request is pending admin approval. You'll be notified once processed.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Wallet Selector */}
            <WalletSelector
              selectedWallet={selectedWallet}
              onWalletChange={setSelectedWallet}
              mainBalance={walletBalances.main}
              bonusBalance={walletBalances.bonus}
            />

            {/* Payment Method Selector */}
            <PaymentMethodSelector
              selectedMethod={selectedMethod}
              onMethodChange={setSelectedMethod}
              selectedAddress={selectedAddress}
              onAddressChange={setSelectedAddress}
            />

            {/* Amount Input */}
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-[#E0E0E0] mb-2">
                Withdrawal Amount
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-[#a9b0b6] font-semibold">₹</span>
                </div>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value)
                    setErrors({})
                  }}
                  min={limits.min}
                  max={Math.min(limits.max, currentBalance)}
                  step="0.01"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] placeholder-[#a9b0b6] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                  placeholder={`Min: ₹${limits.min} | Max: ₹${limits.max.toLocaleString()}`}
                />
              </div>
              {errors.amount && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.amount}
                </p>
              )}
              
              {/* Quick Amount Buttons */}
              <div className="flex gap-2 mt-3">
                {[1000, 5000, 10000, 25000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset.toString())}
                    disabled={preset > currentBalance}
                    className="flex-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#E0E0E0] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ₹{(preset / 1000).toFixed(0)}k
                  </button>
                ))}
              </div>
            </div>

            {/* Fee Breakdown */}
            {amount && parseFloat(amount) > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-[#a9b0b6]">Withdrawal Amount</span>
                  <span className="text-[#E0E0E0] font-semibold">₹{parseFloat(amount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#a9b0b6]">
                    Processing Fee {selectedMethod === 'bank' ? '(2%)' : '(Fixed)'}
                  </span>
                  <span className="text-red-400 font-semibold">-₹{fee.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between">
                  <span className="text-[#E0E0E0] font-semibold">You'll Receive</span>
                  <span className="text-[#00FFB3] font-bold text-lg">₹{netAmount.toFixed(2)}</span>
                </div>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={submitStatus === 'loading' || !amount}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-gradient-to-r from-[#FF6B9D] to-[#C44569] px-6 py-4 text-white font-semibold text-base shadow-[0_10px_30px_-10px_rgba(255,107,157,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(255,107,157,0.9)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitStatus === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader size={20} className="animate-spin" />
                  Processing...
                </span>
              ) : (
                'Submit Withdrawal Request'
              )}
            </motion.button>
          </form>
        )}
      </div>
    </motion.div>
  )
}

export default WithdrawForm
