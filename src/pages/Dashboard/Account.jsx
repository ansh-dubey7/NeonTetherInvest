import React from 'react'
import { motion } from 'framer-motion'
import { UserCircle } from 'lucide-react'
import ProfileSection from '../../components/Dashboard/Account/ProfileSection'
import WalletOverview from '../../components/Dashboard/Account/WalletOverview'
import BankAccounts from '../../components/Dashboard/Account/BankAccounts'
import USDTAddresses from '../../components/Dashboard/Account/USDTAddresses'
import SecuritySettings from '../../components/Dashboard/Account/SecuritySettings'
import ActivityLogs from '../../components/Dashboard/Account/ActivityLogs'

const Account = () => {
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
          <UserCircle size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#E0E0E0]">My Account</h1>
          <p className="text-[#a9b0b6]">Manage your profile, security, and payment methods</p>
        </div>
      </motion.div>

      {/* Profile Section */}
      <motion.div variants={itemVariants}>
        <ProfileSection />
      </motion.div>

      {/* Wallet Overview */}
      <motion.div variants={itemVariants}>
        <WalletOverview />
      </motion.div>

      {/* Payment Methods */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BankAccounts />
        <USDTAddresses />
      </motion.div>

      {/* Security Settings */}
      <motion.div variants={itemVariants}>
        <SecuritySettings />
      </motion.div>

      {/* Activity Logs */}
      <motion.div variants={itemVariants}>
        <ActivityLogs />
      </motion.div>
    </motion.div>
  )
}

export default Account
