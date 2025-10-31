import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, CheckCircle, QrCode, Info } from 'lucide-react'

const DepositInfoCard = () => {
  const [copied, setCopied] = useState(false)
  
  const walletAddress = 'TXYZabc123def456ghi789jkl012mno345pqr'
  const networks = ['TRC20', 'BEP20', 'ERC20']
  const [selectedNetwork, setSelectedNetwork] = useState('TRC20')

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden"
    >
      {/* Animated Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/10 to-[#1E90FF]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent opacity-50" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#00FFB3] to-[#00CC8E] shadow-lg">
            <QrCode size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#E0E0E0]">Deposit Address</h2>
            <p className="text-xs text-[#a9b0b6]">Send USDT to this address</p>
          </div>
        </div>

        {/* Network Selection */}
        <div className="mb-6">
          <label className="text-sm font-medium text-[#E0E0E0] mb-3 block">Select Network</label>
          <div className="grid grid-cols-3 gap-2">
            {networks.map((network) => (
              <button
                key={network}
                onClick={() => setSelectedNetwork(network)}
                className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                  selectedNetwork === network
                    ? 'bg-gradient-to-r from-[#00FFB3] to-[#00CC8E] text-[#0A0F1E] shadow-[0_0_20px_rgba(0,255,179,0.4)]'
                    : 'bg-white/5 text-[#a9b0b6] hover:bg-white/10 border border-white/10'
                }`}
              >
                {network}
              </button>
            ))}
          </div>
        </div>

        {/* QR Code Placeholder */}
        <div className="mb-6 flex justify-center">
          <div className="p-4 rounded-2xl bg-white border-4 border-[#00FFB3]/20 shadow-[0_0_30px_rgba(0,255,179,0.2)]">
            <div className="w-40 h-40 bg-gradient-to-br from-[#00FFB3]/20 to-[#1E90FF]/20 rounded-xl flex items-center justify-center">
              <QrCode size={80} className="text-[#00FFB3]" />
            </div>
          </div>
        </div>

        {/* Wallet Address */}
        <div className="mb-6">
          <label className="text-sm font-medium text-[#E0E0E0] mb-2 block">Wallet Address</label>
          <div className="relative">
            <input
              type="text"
              value={walletAddress}
              readOnly
              className="w-full px-4 py-3 pr-12 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] font-mono text-sm focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/5 hover:bg-[#00FFB3]/20 transition-colors"
            >
              {copied ? (
                <CheckCircle size={18} className="text-[#00FFB3]" />
              ) : (
                <Copy size={18} className="text-[#a9b0b6]" />
              )}
            </motion.button>
          </div>
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-[#00FFB3] mt-2 flex items-center gap-1"
            >
              <CheckCircle size={12} />
              Address copied to clipboard!
            </motion.p>
          )}
        </div>

        {/* Important Info */}
        <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
          <div className="flex gap-3">
            <Info size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-[#cfd3d6] space-y-1">
              <p className="font-semibold text-[#E0E0E0]">Important Notes:</p>
              <p>• Send only USDT to this address on {selectedNetwork} network</p>
              <p>• Minimum deposit: <span className="text-[#00FFB3] font-semibold">₹500</span></p>
              <p>• Deposits are credited after <span className="text-[#00FFB3]">3 confirmations</span></p>
              <p>• Wrong network deposits cannot be recovered</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default DepositInfoCard
