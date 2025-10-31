import React from 'react'
import { motion } from 'framer-motion'
import { HeadphonesIcon } from 'lucide-react'
import SupportOverview from '../../components/Dashboard/Support/SupportOverview'
import ContactSupportCard from '../../components/Dashboard/Support/ContactSupportCard'
import HelpTopicsGrid from '../../components/Dashboard/Support/HelpTopicsGrid'
import TicketForm from '../../components/Dashboard/Support/TicketForm'
import DocumentSection from '../../components/Dashboard/Support/DocumentSection'
import FAQAccordion from '../../components/Dashboard/Support/FAQAccordion'

const Support = () => {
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
          <HeadphonesIcon size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#E0E0E0]">Customer Support Center</h1>
          <p className="text-[#a9b0b6]">We're here to help you with deposits, withdrawals, and investment assistance</p>
        </div>
      </motion.div>

      {/* Support Overview */}
      <motion.div variants={itemVariants}>
        <SupportOverview />
      </motion.div>

      {/* Contact Support Card */}
      <motion.div variants={itemVariants}>
        <ContactSupportCard />
      </motion.div>

      {/* Help Topics Grid */}
      <motion.div variants={itemVariants}>
        <HelpTopicsGrid />
      </motion.div>

      {/* Ticket Form & Documents */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TicketForm />
        <DocumentSection />
      </motion.div>

      {/* FAQ Accordion */}
      <motion.div variants={itemVariants}>
        <FAQAccordion />
      </motion.div>
    </motion.div>
  )
}

export default Support
