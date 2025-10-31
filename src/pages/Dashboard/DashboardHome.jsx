import React from 'react'
import { motion } from 'framer-motion'
import StatsCards from '../../components/Dashboard/Overview/StatsCards'
import ROIChart from '../../components/Dashboard/Overview/ROIChart'
import QuickActions from '../../components/Dashboard/Overview/QuickActions'
import ActivePlans from '../../components/Dashboard/Overview/ActivePlans'
import RecentTransactions from '../../components/Dashboard/Overview/RecentTransactions'

const DashboardHome = () => {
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
      {/* Stats Cards */}
      <motion.div variants={itemVariants}>
        <StatsCards />
      </motion.div>

      {/* ROI Chart + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <ROIChart />
        </motion.div>
        <motion.div variants={itemVariants}>
          <QuickActions />
        </motion.div>
      </div>

      {/* Active Plans + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={itemVariants}>
          <ActivePlans />
        </motion.div>
        <motion.div variants={itemVariants}>
          <RecentTransactions />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default DashboardHome
