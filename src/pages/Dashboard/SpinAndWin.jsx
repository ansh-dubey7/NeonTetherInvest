import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Disc } from 'lucide-react'
import SpinWheel from '../../components/Dashboard/SpinAndWin/SpinWheel'
import SpinStats from '../../components/Dashboard/SpinAndWin/SpinStats'
import SpinHistory from '../../components/Dashboard/SpinAndWin/SpinHistory'
import RewardModal from '../../components/Dashboard/SpinAndWin/RewardModal'

const SpinAndWin = () => {
  const [spinsLeft, setSpinsLeft] = useState(7)
  const [totalSpins, setTotalSpins] = useState(42)
  const [totalEarned, setTotalEarned] = useState(125) // in USDT
  const [history, setHistory] = useState([
    { id: 1, date: '2024-10-30 18:45', reward: '10 USDT', status: 'Claimed' },
    { id: 2, date: '2024-10-29 15:12', reward: 'ROI Booster', status: 'Claimed' },
    { id: 3, date: '2024-10-28 12:08', reward: 'Free Spin', status: 'Claimed' },
    { id: 4, date: '2024-10-27 09:20', reward: '5 USDT', status: 'Claimed' },
    { id: 5, date: '2024-10-26 19:10', reward: '15 USDT', status: 'Claimed' }
  ])
  const [modalOpen, setModalOpen] = useState(false)
  const [lastReward, setLastReward] = useState(null)

  const handleSpinComplete = (prize) => {
    setLastReward(prize)
    setModalOpen(true)

    // Update mock aggregates
    setTotalSpins((t) => t + 1)
    if (prize.includes('USDT')) {
      const val = parseInt(prize)
      setTotalEarned((e) => e + val)
    } else if (prize === 'Free Spin') {
      setSpinsLeft((s) => s + 1)
    }

    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      reward: prize,
      status: 'Pending'
    }
    setHistory((h) => [newEntry, ...h])
  }

  const consumeSpin = () => setSpinsLeft((s) => Math.max(0, s - 1))

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] shadow-lg">
          <Disc size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#E0E0E0]">Spin & Win</h1>
          <p className="text-[#a9b0b6]">Earn rewards with every qualifying referral on NeonTether</p>
        </div>
      </div>

      {/* Grid: Wheel + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SpinWheel
            spinsLeft={spinsLeft}
            onConsumeSpin={consumeSpin}
            onComplete={handleSpinComplete}
          />
        </div>
        <div>
          <SpinStats spinsLeft={spinsLeft} totalSpins={totalSpins} totalEarned={totalEarned} />
        </div>
      </div>

      {/* History */}
      <SpinHistory history={history} />

      {/* Reward Modal */}
      <RewardModal
        open={modalOpen}
        reward={lastReward}
        onClose={() => setModalOpen(false)}
        onClaim={() => {
          // mark top pending as claimed
          setHistory((h) => h.map((it, idx) => (idx === 0 && it.status === 'Pending' ? { ...it, status: 'Claimed' } : it)))
          setModalOpen(false)
        }}
      />
    </motion.div>
  )
}

export default SpinAndWin
