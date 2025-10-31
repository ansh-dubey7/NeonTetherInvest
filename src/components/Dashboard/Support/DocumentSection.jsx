import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Eye, File } from 'lucide-react'

const DocumentSection = () => {
  const documents = [
    {
      id: 1,
      name: 'Terms & Conditions',
      type: 'PDF',
      size: '245 KB',
      uploadedDate: '2024-01-15',
      icon: FileText,
      color: 'from-[#00FFB3] to-[#00CC8E]'
    },
    {
      id: 2,
      name: 'Privacy Policy',
      type: 'PDF',
      size: '180 KB',
      uploadedDate: '2024-01-15',
      icon: FileText,
      color: 'from-[#1E90FF] to-[#1565C0]'
    },
    {
      id: 3,
      name: 'Investment Guide',
      type: 'PDF',
      size: '520 KB',
      uploadedDate: '2024-02-01',
      icon: File,
      color: 'from-[#FFD700] to-[#FFA500]'
    },
    {
      id: 4,
      name: 'Company Certificate',
      type: 'PDF',
      size: '1.2 MB',
      uploadedDate: '2024-01-10',
      icon: FileText,
      color: 'from-[#FF6B9D] to-[#C44569]'
    }
  ]

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/10 to-[#1E90FF]/10 opacity-50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent opacity-50" />
      
      <div className="relative">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#E0E0E0] mb-1">Company Documents</h2>
          <p className="text-sm text-[#a9b0b6]">Important documents and certificates</p>
        </div>

        {/* Documents List */}
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {documents.map((doc, index) => {
            const Icon = doc.icon
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Icon */}
                    <div className={`flex-shrink-0 p-2.5 rounded-lg bg-gradient-to-br ${doc.color}`}>
                      <Icon size={20} className="text-white" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-[#E0E0E0] mb-1 truncate">{doc.name}</h3>
                      <div className="flex items-center gap-3 text-xs text-[#a9b0b6]">
                        <span className={`px-2 py-0.5 rounded bg-gradient-to-r ${doc.color} bg-opacity-20 text-white font-medium`}>
                          {doc.type}
                        </span>
                        <span>{doc.size}</span>
                        <span>•</span>
                        <span>{doc.uploadedDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-[#1E90FF]/20 transition-colors"
                      title="View"
                    >
                      <Eye size={16} className="text-[#1E90FF]" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-[#00FFB3]/20 transition-colors"
                      title="Download"
                    >
                      <Download size={16} className="text-[#00FFB3]" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Info */}
        <div className="mt-4 p-3 rounded-xl border border-[#FFD700]/20 bg-[#FFD700]/5">
          <p className="text-xs text-[#cfd3d6]">
            <span className="text-[#FFD700] font-semibold">Info:</span> All documents are official and verified. Download for your records.
          </p>
        </div>
      </div>
    </div>
  )
}

export default DocumentSection
