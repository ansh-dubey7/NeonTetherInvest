import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Coins, ChevronDown, Plus } from 'lucide-react'

const PaymentMethodSelector = ({ selectedMethod, onMethodChange, selectedAddress, onAddressChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const methods = [
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: Building2,
      color: 'from-[#1E90FF] to-[#1565C0]',
      description: '24-48 hours processing'
    },
    {
      id: 'usdt',
      name: 'USDT (TRC20)',
      icon: Coins,
      color: 'from-[#00FFB3] to-[#00CC8E]',
      description: 'Instant after approval'
    }
  ]

  const bankAccounts = [
    {
      id: 'bank1',
      type: 'bank',
      name: 'HDFC Bank',
      details: 'Account: ****6789',
      accountNumber: '1234567890',
      ifsc: 'HDFC0001234',
      holderName: 'Rajesh Kumar'
    },
    {
      id: 'bank2',
      type: 'bank',
      name: 'State Bank of India',
      details: 'Account: ****3456',
      accountNumber: '9876543210',
      ifsc: 'SBIN0005678',
      holderName: 'Rajesh Kumar'
    }
  ]

  const usdtAddresses = [
    {
      id: 'usdt1',
      type: 'usdt',
      name: 'Primary USDT Wallet',
      details: 'TXYZabc...def123',
      address: 'TXYZabc123def456ghi789jkl012mno345pqr',
      network: 'TRC20'
    },
    {
      id: 'usdt2',
      type: 'usdt',
      name: 'Secondary USDT Wallet',
      details: 'TQRStuv...xyz789',
      address: 'TQRStuv456xyz789abc012def345ghi678jkl',
      network: 'TRC20'
    }
  ]

  const availableAddresses = selectedMethod === 'bank' ? bankAccounts : usdtAddresses
  const selectedAddressData = availableAddresses.find(addr => addr.id === selectedAddress)

  return (
    <div className="space-y-5">
      {/* Payment Method Selection */}
      <div>
        <label className="block text-sm font-medium text-[#E0E0E0] mb-3">
          Withdrawal Method
        </label>
        
        <div className="grid grid-cols-2 gap-3">
          {methods.map((method) => {
            const Icon = method.icon
            const isSelected = selectedMethod === method.id
            
            return (
              <motion.button
                key={method.id}
                onClick={() => {
                  onMethodChange(method.id)
                  onAddressChange(method.id === 'bank' ? 'bank1' : 'usdt1')
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative rounded-xl p-4 border transition-all ${
                  isSelected
                    ? 'border-[#00FFB3]/40 bg-[#00FFB3]/10 ring-2 ring-[#00FFB3]/20'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB3]/20 to-transparent rounded-xl" />
                )}
                
                <div className="relative text-center">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${method.color} mb-2 shadow-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#E0E0E0] mb-1">
                    {method.name}
                  </h3>
                  <p className="text-xs text-[#a9b0b6]">{method.description}</p>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Address/Account Selector */}
      <div>
        <label className="block text-sm font-medium text-[#E0E0E0] mb-2">
          {selectedMethod === 'bank' ? 'Select Bank Account' : 'Select USDT Address'}
        </label>
        
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-[#E0E0E0] text-left focus:outline-none focus:border-[#00FFB3]/40 focus:ring-2 focus:ring-[#00FFB3]/20 transition-all flex items-center justify-between"
          >
            <div className="flex-1">
              {selectedAddressData ? (
                <div>
                  <p className="text-sm font-medium">{selectedAddressData.name}</p>
                  <p className="text-xs text-[#a9b0b6] font-mono">{selectedAddressData.details}</p>
                </div>
              ) : (
                <p className="text-sm text-[#a9b0b6]">Select an address</p>
              )}
            </div>
            <ChevronDown 
              size={18} 
              className={`text-[#a9b0b6] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute z-10 w-full mt-2 rounded-xl border border-white/10 bg-[#0A0F1E]/95 backdrop-blur-xl shadow-xl overflow-hidden"
              >
                <div className="max-h-60 overflow-y-auto">
                  {availableAddresses.map((address) => (
                    <button
                      key={address.id}
                      onClick={() => {
                        onAddressChange(address.id)
                        setIsDropdownOpen(false)
                      }}
                      className={`w-full px-4 py-3 text-left hover:bg-white/10 transition-colors border-b border-white/5 last:border-b-0 ${
                        selectedAddress === address.id ? 'bg-[#00FFB3]/10' : ''
                      }`}
                    >
                      <p className="text-sm font-medium text-[#E0E0E0] mb-1">{address.name}</p>
                      <p className="text-xs text-[#a9b0b6] font-mono">{address.details}</p>
                      {address.type === 'bank' && (
                        <p className="text-xs text-[#a9b0b6] mt-1">IFSC: {address.ifsc}</p>
                      )}
                      {address.type === 'usdt' && (
                        <p className="text-xs text-[#a9b0b6] mt-1">Network: {address.network}</p>
                      )}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={() => setIsDropdownOpen(false)}
                  className="w-full px-4 py-3 text-left bg-white/5 hover:bg-white/10 transition-colors border-t border-white/10"
                >
                  <div className="flex items-center gap-2 text-[#00FFB3]">
                    <Plus size={16} />
                    <span className="text-sm font-medium">Add New {selectedMethod === 'bank' ? 'Account' : 'Address'}</span>
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Selected Address Details */}
        {selectedAddressData && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 p-4 rounded-xl bg-white/5 border border-white/10"
          >
            <p className="text-xs text-[#a9b0b6] mb-2">Selected Details:</p>
            {selectedMethod === 'bank' ? (
              <div className="space-y-1 text-sm">
                <p className="text-[#E0E0E0]"><span className="text-[#a9b0b6]">Account Holder:</span> {selectedAddressData.holderName}</p>
                <p className="text-[#E0E0E0] font-mono"><span className="text-[#a9b0b6]">Account Number:</span> {selectedAddressData.accountNumber}</p>
                <p className="text-[#E0E0E0] font-mono"><span className="text-[#a9b0b6]">IFSC Code:</span> {selectedAddressData.ifsc}</p>
              </div>
            ) : (
              <div className="space-y-1 text-sm">
                <p className="text-[#E0E0E0]"><span className="text-[#a9b0b6]">Network:</span> {selectedAddressData.network}</p>
                <p className="text-[#E0E0E0] font-mono text-xs break-all"><span className="text-[#a9b0b6]">Address:</span> {selectedAddressData.address}</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default PaymentMethodSelector
