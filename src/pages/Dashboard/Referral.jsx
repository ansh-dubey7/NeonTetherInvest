import React from 'react'
import { motion } from 'framer-motion'
import { Users } from 'lucide-react'
import ReferralOverview from '../../components/Dashboard/Referral/ReferralOverview'
import ReferralLevels from '../../components/Dashboard/Referral/ReferralLevels'
import ReferralHistory from '../../components/Dashboard/Referral/ReferralHistory'
import ReferralInfoCard from '../../components/Dashboard/Referral/ReferralInfoCard'

const Referral = () => {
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
          <Users size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#E0E0E0]">Referral Program</h1>
          <p className="text-[#a9b0b6]">Invite friends and earn rewards on every level</p>
        </div>
      </motion.div>

      {/* Referral Overview */}
      <motion.div variants={itemVariants}>
        <ReferralOverview />
      </motion.div>

      {/* Info Card */}
      <motion.div variants={itemVariants}>
        <ReferralInfoCard />
      </motion.div>

      {/* Referral Levels */}
      <motion.div variants={itemVariants}>
        <ReferralLevels />
      </motion.div>

      {/* Referral History */}
      <motion.div variants={itemVariants}>
        <ReferralHistory />
      </motion.div>
    </motion.div>
  )
}

export default Referral
