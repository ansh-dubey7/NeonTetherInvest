import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Wallet, Send, Upload, AlertCircle, CheckCircle, Loader } from 'lucide-react'

const DepositForm = () => {
  const [formData, setFormData] = useState({
    amount: '',
    txid: '',
    proofFile: null
  })
  const [errors, setErrors] = useState({})
  const [submitStatus, setSubmitStatus] = useState(null) // 'loading' | 'success' | null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, proofFile: file }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.amount || parseFloat(formData.amount) < 500) {
      newErrors.amount = 'Minimum deposit is ₹500'
    }
    
    if (!formData.txid || formData.txid.length < 10) {
      newErrors.txid = 'Please enter a valid Transaction ID'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setSubmitStatus('loading')
    
    // Simulate API call
    setTimeout(() => {
      console.log('Deposit submitted:', formData)
      setSubmitStatus('success')
      
      setTimeout(() => {
        setFormData({
          amount: '',
          txid: '',
          proofFile: null
        })
        setSubmitStatus(null)
      }, 3000)
    }, 1500)
  }

  const getPlanInfo = () => {
    const amount = parseFloat(formData.amount) || 0
    if (amount >= 50000) return { plan: 'Elite Plan', roi: '2.5%', color: 'text-[#FF6B9D]' }
    if (amount >= 25000) return { plan: 'Premium Plan', roi: '2%', color: 'text-[#FFD700]' }
    if (amount >= 10000) return { plan: 'Standard Plan', roi: '1.5%', color: 'text-[#1E90FF]' }
    if (amount >= 500) return { plan: 'Basic Plan', roi: '1%', color: 'text-[#00FFB3]' }
    return null
  }

  const planInfo = getPlanInfo()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent opacity-50" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#1E90FF] to-[#1565C0] shadow-[0_0_20px_rgba(30,144,255,0.4)]">
            <Wallet size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Submit Deposit</h2>
            <p className="text-xs text-[#a9b0b6]">Enter transaction details</p>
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
            Deposit Submitted!
          </h3>
          <p className="text-[#cfd3d6] text-sm">
            Your deposit is pending admin approval. You'll be notified once processed.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Amount Field */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-[#E0E0E0] mb-2">
              Deposit Amount (₹ / USDT)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Wallet size={18} className="text-[#a9b0b6]" />
              </div>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                min="500"
                step="0.01"
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] placeholder-[#a9b0b6] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                placeholder="Enter amount (Min: ₹500)"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.amount}
              </p>
            )}
            {planInfo && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-sm text-[#cfd3d6]"
              >
                Selected Plan: <span className={`font-semibold ${planInfo.color}`}>{planInfo.plan}</span> • Daily ROI: <span className="text-[#00FFB3]">{planInfo.roi}</span>
              </motion.p>
            )}
          </div>

          {/* TXID Field */}
          <div>
            <label htmlFor="txid" className="block text-sm font-medium text-[#E0E0E0] mb-2">
              Transaction ID (TXID)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Send size={18} className="text-[#a9b0b6]" />
              </div>
              <input
                type="text"
                id="txid"
                name="txid"
                value={formData.txid}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] placeholder-[#a9b0b6] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all font-mono text-sm"
                placeholder="Enter transaction hash"
              />
            </div>
            {errors.txid && (
              <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.txid}
              </p>
            )}
          </div>

          {/* File Upload */}
          <div>
            <label htmlFor="proof" className="block text-sm font-medium text-[#E0E0E0] mb-2">
              Upload Proof (Optional)
            </label>
            <div className="relative">
              <input
                type="file"
                id="proof"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <label
                htmlFor="proof"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-dashed border-white/20 bg-white/5 text-[#a9b0b6] hover:border-[#00FFB3]/40 hover:bg-white/10 transition-all cursor-pointer group"
              >
                <Upload size={18} className="group-hover:text-[#00FFB3] transition-colors" />
                <span className="text-sm group-hover:text-[#E0E0E0] transition-colors">
                  {formData.proofFile ? formData.proofFile.name : 'Click to upload screenshot'}
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={submitStatus === 'loading'}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#00CC8E] px-6 py-4 text-[#0A0F1E] font-semibold text-base shadow-[0_10px_30px_-10px_rgba(0,255,179,0.65)] hover:shadow-[0_18px_50px_-12px_rgba(0,255,179,0.9)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitStatus === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <Loader size={20} className="animate-spin" />
                Processing...
              </span>
            ) : (
              'Submit Deposit'
            )}
          </motion.button>
        </form>
      )}
      </div>
    </motion.div>
  )
}

export default DepositForm
