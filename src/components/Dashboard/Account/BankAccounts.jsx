import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Plus, Edit2, Trash2, X } from 'lucide-react'

const BankAccounts = () => {
  const [accounts, setAccounts] = useState([
    {
      id: 1,
      bankName: 'HDFC Bank',
      accountNumber: '1234567890',
      ifsc: 'HDFC0001234',
      holderName: 'Rajesh Kumar',
      isPrimary: true
    },
    {
      id: 2,
      bankName: 'State Bank of India',
      accountNumber: '9876543210',
      ifsc: 'SBIN0005678',
      holderName: 'Rajesh Kumar',
      isPrimary: false
    }
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState(null)
  const [formData, setFormData] = useState({
    bankName: '',
    accountNumber: '',
    ifsc: '',
    holderName: ''
  })

  const handleAdd = () => {
    setEditingAccount(null)
    setFormData({ bankName: '', accountNumber: '', ifsc: '', holderName: '' })
    setIsModalOpen(true)
  }

  const handleEdit = (account) => {
    setEditingAccount(account)
    setFormData(account)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    setAccounts(accounts.filter(acc => acc.id !== id))
  }

  const handleSave = () => {
    if (editingAccount) {
      setAccounts(accounts.map(acc => acc.id === editingAccount.id ? { ...formData, id: acc.id, isPrimary: acc.isPrimary } : acc))
    } else {
      setAccounts([...accounts, { ...formData, id: Date.now(), isPrimary: false }])
    }
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent opacity-50" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#1E90FF] to-[#1565C0]">
                <Building2 size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#E0E0E0]">Bank Accounts</h2>
                <p className="text-sm text-[#a9b0b6]">{accounts.length} accounts</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold text-sm shadow-lg hover:shadow-[#00FFB3]/50 transition-all flex items-center gap-2"
            >
              <Plus size={16} />
              Add Account
            </motion.button>
          </div>

          {/* Accounts List */}
          <div className="space-y-3">
            {accounts.map((account, index) => (
              <motion.div
                key={account.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-base font-semibold text-[#E0E0E0]">{account.bankName}</h3>
                      {account.isPrimary && (
                        <span className="px-2 py-0.5 rounded-full bg-[#00FFB3]/10 border border-[#00FFB3]/20 text-[#00FFB3] text-xs font-semibold">
                          Primary
                        </span>
                      )}
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="text-[#a9b0b6]">
                        <span className="text-[#E0E0E0] font-mono">****{account.accountNumber.slice(-4)}</span>
                      </p>
                      <p className="text-[#a9b0b6]">IFSC: <span className="text-[#E0E0E0] font-mono">{account.ifsc}</span></p>
                      <p className="text-[#a9b0b6]">Holder: <span className="text-[#E0E0E0]">{account.holderName}</span></p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleEdit(account)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-[#1E90FF]/20 transition-colors"
                    >
                      <Edit2 size={16} className="text-[#1E90FF]" />
                    </motion.button>
                    {!account.isPrimary && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(account.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-red-400/20 transition-colors"
                      >
                        <Trash2 size={16} className="text-red-400" />
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0A0F1E] backdrop-blur-xl p-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/10 to-[#00FFB3]/10 opacity-50" />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-[#E0E0E0]">
                    {editingAccount ? 'Edit Bank Account' : 'Add Bank Account'}
                  </h3>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <X size={20} className="text-[#a9b0b6]" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Bank Name</label>
                    <input
                      type="text"
                      value={formData.bankName}
                      onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                      placeholder="e.g., HDFC Bank"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Account Number</label>
                    <input
                      type="text"
                      value={formData.accountNumber}
                      onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] font-mono focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                      placeholder="1234567890"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">IFSC Code</label>
                    <input
                      type="text"
                      value={formData.ifsc}
                      onChange={(e) => setFormData({ ...formData, ifsc: e.target.value.toUpperCase() })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] font-mono focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                      placeholder="HDFC0001234"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Account Holder Name</label>
                    <input
                      type="text"
                      value={formData.holderName}
                      onChange={(e) => setFormData({ ...formData, holderName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                      placeholder="Full name as per bank"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg hover:shadow-[#00FFB3]/50 transition-all"
                  >
                    {editingAccount ? 'Update' : 'Add'} Account
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#E0E0E0] font-semibold transition-all"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default BankAccounts
