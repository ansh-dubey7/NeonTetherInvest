import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coins, Plus, Edit2, Trash2, X, Copy, CheckCircle } from 'lucide-react'

const USDTAddresses = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      label: 'Primary USDT Wallet',
      address: 'TXYZabc123def456ghi789jkl012mno345pqr',
      network: 'TRC20',
      isPrimary: true
    },
    {
      id: 2,
      label: 'Secondary USDT Wallet',
      address: 'TQRStuv456xyz789abc012def345ghi678jkl',
      network: 'TRC20',
      isPrimary: false
    }
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [formData, setFormData] = useState({
    label: '',
    address: '',
    network: 'TRC20'
  })

  const handleCopy = (id, address) => {
    navigator.clipboard.writeText(address)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleAdd = () => {
    setEditingAddress(null)
    setFormData({ label: '', address: '', network: 'TRC20' })
    setIsModalOpen(true)
  }

  const handleEdit = (address) => {
    setEditingAddress(address)
    setFormData(address)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    setAddresses(addresses.filter(addr => addr.id !== id))
  }

  const handleSave = () => {
    if (editingAddress) {
      setAddresses(addresses.map(addr => addr.id === editingAddress.id ? { ...formData, id: addr.id, isPrimary: addr.isPrimary } : addr))
    } else {
      setAddresses([...addresses, { ...formData, id: Date.now(), isPrimary: false }])
    }
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent opacity-50" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#00FFB3] to-[#00CC8E]">
                <Coins size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#E0E0E0]">USDT Addresses</h2>
                <p className="text-sm text-[#a9b0b6]">{addresses.length} addresses</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold text-sm shadow-lg hover:shadow-[#00FFB3]/50 transition-all flex items-center gap-2"
            >
              <Plus size={16} />
              Add Address
            </motion.button>
          </div>

          {/* Addresses List */}
          <div className="space-y-3">
            {addresses.map((address, index) => (
              <motion.div
                key={address.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-base font-semibold text-[#E0E0E0]">{address.label}</h3>
                      {address.isPrimary && (
                        <span className="px-2 py-0.5 rounded-full bg-[#00FFB3]/10 border border-[#00FFB3]/20 text-[#00FFB3] text-xs font-semibold">
                          Primary
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-[#1E90FF]/10 border border-[#1E90FF]/20 text-[#1E90FF] text-xs font-semibold">
                        {address.network}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-[#a9b0b6] font-mono break-all">
                        {address.address}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleCopy(address.id, address.address)}
                        className="flex-shrink-0 p-1.5 rounded-lg bg-white/5 hover:bg-[#00FFB3]/20 transition-colors"
                      >
                        {copiedId === address.id ? (
                          <CheckCircle size={14} className="text-[#00FFB3]" />
                        ) : (
                          <Copy size={14} className="text-[#a9b0b6]" />
                        )}
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleEdit(address)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-[#1E90FF]/20 transition-colors"
                    >
                      <Edit2 size={16} className="text-[#1E90FF]" />
                    </motion.button>
                    {!address.isPrimary && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(address.id)}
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
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-[#E0E0E0]">
                    {editingAddress ? 'Edit USDT Address' : 'Add USDT Address'}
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
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Label</label>
                    <input
                      type="text"
                      value={formData.label}
                      onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                      placeholder="e.g., Primary USDT Wallet"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">USDT Address</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] font-mono text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all resize-none"
                      placeholder="TXYZabc123def456ghi789jkl012mno345pqr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#E0E0E0] mb-2">Network</label>
                    <select
                      value={formData.network}
                      onChange={(e) => setFormData({ ...formData, network: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
                    >
                      <option value="TRC20">TRC20 (Tron)</option>
                      <option value="ERC20">ERC20 (Ethereum)</option>
                      <option value="BEP20">BEP20 (BSC)</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00FFB3] to-[#1E90FF] text-white font-semibold shadow-lg hover:shadow-[#00FFB3]/50 transition-all"
                  >
                    {editingAddress ? 'Update' : 'Add'} Address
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

export default USDTAddresses
