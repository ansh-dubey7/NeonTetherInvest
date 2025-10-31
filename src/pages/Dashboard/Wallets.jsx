import React from 'react'
import { motion } from 'framer-motion'
import { Wallet } from 'lucide-react'
import WalletSummary from '../../components/Dashboard/Wallets/WalletSummary'
import WalletBreakdownChart from '../../components/Dashboard/Wallets/WalletBreakdownChart'
import TransactionHistory from '../../components/Dashboard/Wallets/TransactionHistory'
import WalletActions from '../../components/Dashboard/Wallets/WalletActions'

const Wallets = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] shadow-lg">
          <Wallet size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#E0E0E0]">My Wallets</h1>
          <p className="text-[#a9b0b6]">Manage your balances and view transaction history</p>
        </div>
      </motion.div>

      {/* Wallet Summary & Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WalletSummary />
        </div>
        <div>
          <WalletActions />
        </div>
      </motion.div>

      {/* Breakdown Chart */}
      <motion.div variants={itemVariants}>
        <WalletBreakdownChart />
      </motion.div>

      {/* Transaction History */}
      <motion.div variants={itemVariants}>
        <TransactionHistory />
      </motion.div>
    </motion.div>
  )
}

export default Wallets
