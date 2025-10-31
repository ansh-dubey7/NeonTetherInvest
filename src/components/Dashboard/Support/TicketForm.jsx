import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Upload, CheckCircle, X } from 'lucide-react'

const TicketForm = () => {
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    description: '',
    file: null
  })
  const [showSuccess, setShowSuccess] = useState(false)

  const categories = [
    'Deposit Issue',
    'Withdrawal Issue',
    'Account Problem',
    'Referral Query',
    'Technical Support',
    'Other'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Ticket submitted:', formData)
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setFormData({ subject: '', category: '', description: '', file: null })
    }, 3000)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData({ ...formData, file })
    }
  }

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent opacity-50" />
        
        <div className="relative">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Submit a Support Ticket</h2>
            <p className="text-sm text-[#a9b0b6]">Describe your issue and we'll get back to you soon</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] placeholder-[#a9b0b6] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                placeholder="Brief description of your issue"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
              >
                <option value="" className="bg-[#0A0F1E]">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#0A0F1E]">{cat}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] placeholder-[#a9b0b6] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all resize-none"
                placeholder="Provide detailed information about your issue..."
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Attachment (Optional)</label>
              <div className="relative">
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*,.pdf"
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#a9b0b6] hover:bg-white/10 hover:border-[#00FFB3]/40 transition-all cursor-pointer"
                >
                  <Upload size={18} />
                  <span className="text-sm">
                    {formData.file ? formData.file.name : 'Upload screenshot or document'}
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg hover:shadow-[#00FFB3]/50 transition-all flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Submit Ticket
            </motion.button>
          </form>

          {/* Info */}
          <div className="mt-4 p-3 rounded-xl border border-[#1E90FF]/20 bg-[#1E90FF]/5">
            <p className="text-xs text-[#cfd3d6]">
              <span className="text-[#1E90FF] font-semibold">Note:</span> We typically respond within 24 hours. You'll receive updates via email.
            </p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0A0F1E] backdrop-blur-xl p-6 relative overflow-hidden text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-70" />
              
              <div className="relative">
                <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] flex items-center justify-center shadow-[0_0_40px_rgba(0,255,179,0.6)]">
                  <CheckCircle size={40} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-[#E0E0E0] mb-2">Ticket Submitted!</h3>
                <p className="text-sm text-[#a9b0b6] mb-6">
                  Your support ticket has been successfully submitted. Our team will review it and respond within 24 hours.
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSuccess(false)}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg transition-all"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default TicketForm
