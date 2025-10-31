import React, { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Wallet, 
  ArrowDownToLine, 
  Users, 
  CreditCard, 
  User, 
  Disc, 
  HeadphonesIcon, 
  LogOut,
  Menu,
  X,
  Bell,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const DashboardLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Deposit', path: '/dashboard/deposit', icon: Wallet },
    { name: 'Withdraw', path: '/dashboard/withdraw', icon: ArrowDownToLine },
    { name: 'Referral', path: '/dashboard/referral', icon: Users },
    { name: 'Wallets', path: '/dashboard/wallets', icon: CreditCard },
    { name: 'Account', path: '/dashboard/account', icon: User },
    { name: 'Spin & Win', path: '/dashboard/spin', icon: Disc },
    { name: 'Support', path: '/dashboard/support', icon: HeadphonesIcon }
  ]

  const handleLogout = () => {
    // Handle logout logic
    console.log('Logging out...')
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-[#E0E0E0] relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,255,179,0.08),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(30,144,255,0.06),transparent_50%)]" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      {/* Animated Light Streaks */}
      <motion.div
        animate={{
          x: ['-100%', '200%'],
          opacity: [0, 0.3, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="fixed top-0 left-0 w-96 h-1 bg-gradient-to-r from-transparent via-[#00FFB3] to-transparent blur-sm"
      />

      <div className="relative flex h-screen overflow-hidden">
        {/* Sidebar - Desktop */}
        <motion.aside
          initial={false}
          animate={{ width: sidebarCollapsed ? '80px' : '280px' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="hidden lg:flex flex-col border-r border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-xl relative z-20"
        >
          {/* Logo */}
          <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#00FFB3] to-[#1E90FF] shadow-lg" />
                <span className="text-lg font-semibold">NeonTether</span>
              </motion.div>
            )}
            {sidebarCollapsed && (
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#00FFB3] to-[#1E90FF] shadow-lg mx-auto" />
            )}
          </div>

          {/* Toggle Button */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute -right-3 top-24 w-6 h-6 rounded-full bg-[#00FFB3] border-2 border-[#0A0F1E] flex items-center justify-center hover:scale-110 transition-transform z-30"
          >
            {sidebarCollapsed ? <ChevronRight size={14} className="text-[#0A0F1E]" /> : <ChevronLeft size={14} className="text-[#0A0F1E]" />}
          </button>

          {/* Navigation */}
          <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              
              return (
                <motion.button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  whileHover={{ x: 4 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative group ${
                    active
                      ? 'bg-gradient-to-r from-[#00FFB3]/20 to-[#1E90FF]/10 text-[#00FFB3] shadow-[0_0_20px_rgba(0,255,179,0.3)]'
                      : 'text-[#a9b0b6] hover:bg-white/5 hover:text-[#E0E0E0]'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-[#00FFB3]/20 to-[#1E90FF]/10 rounded-xl"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon size={20} className={`relative z-10 ${active ? 'drop-shadow-[0_0_8px_rgba(0,255,179,0.8)]' : ''}`} />
                  {!sidebarCollapsed && (
                    <span className="relative z-10 font-medium text-sm">{item.name}</span>
                  )}
                  {active && !sidebarCollapsed && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00FFB3] shadow-[0_0_8px_rgba(0,255,179,0.8)]" />
                  )}
                </motion.button>
              )
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-3 border-t border-white/10">
            <motion.button
              onClick={handleLogout}
              whileHover={{ x: 4 }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
            >
              <LogOut size={20} />
              {!sidebarCollapsed && <span className="font-medium text-sm">Logout</span>}
            </motion.button>
          </div>
        </motion.aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {mobileSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileSidebarOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25 }}
                className="fixed left-0 top-0 bottom-0 w-72 bg-[#0A0F1E] border-r border-white/10 backdrop-blur-xl z-50 lg:hidden flex flex-col"
              >
                {/* Mobile Header */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#00FFB3] to-[#1E90FF] shadow-lg" />
                    <span className="text-lg font-semibold">NeonTether</span>
                  </div>
                  <button
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-2 rounded-lg hover:bg-white/5"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    const active = isActive(item.path)
                    
                    return (
                      <button
                        key={item.path}
                        onClick={() => {
                          navigate(item.path)
                          setMobileSidebarOpen(false)
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          active
                            ? 'bg-gradient-to-r from-[#00FFB3]/20 to-[#1E90FF]/10 text-[#00FFB3]'
                            : 'text-[#a9b0b6] hover:bg-white/5 hover:text-[#E0E0E0]'
                        }`}
                      >
                        <Icon size={20} />
                        <span className="font-medium text-sm">{item.name}</span>
                      </button>
                    )
                  })}
                </nav>

                {/* Mobile Logout */}
                <div className="p-3 border-t border-white/10">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
                  >
                    <LogOut size={20} />
                    <span className="font-medium text-sm">Logout</span>
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="h-20 border-b border-white/10 bg-gradient-to-r from-white/5 to-white/[0.02] backdrop-blur-xl relative z-10"
          >
            <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              {/* Left - Mobile Menu + Search */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setMobileSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-white/5"
                >
                  <Menu size={24} />
                </button>
                <div>
                  <h1 className="text-lg sm:text-xl font-semibold text-[#E0E0E0]">
                    Welcome back, Investor
                  </h1>
                  <p className="text-xs text-[#a9b0b6] hidden sm:block">
                    Track your investments and earnings
                  </p>
                </div>
              </div>

              {/* Right - Wallets + Notifications + Profile */}
              <div className="flex items-center gap-3 sm:gap-6">
                {/* Wallet Balances */}
                <div className="hidden md:flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-[#a9b0b6]">Main Wallet</p>
                    <p className="text-sm font-semibold text-[#00FFB3]">₹45,250</p>
                  </div>
                  <div className="h-8 w-px bg-white/10" />
                  <div className="text-right">
                    <p className="text-xs text-[#a9b0b6]">Bonus Wallet</p>
                    <p className="text-sm font-semibold text-[#FF6B9D]">₹8,420</p>
                  </div>
                </div>

                {/* Notifications */}
                <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#00FFB3] rounded-full animate-pulse" />
                </button>

                {/* Profile */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#1E90FF] flex items-center justify-center text-sm font-semibold">
                    RK
                  </div>
                  <span className="hidden sm:block text-sm font-medium">Rajesh K.</span>
                </div>
              </div>
            </div>
          </motion.header>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-6 lg:p-8">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
  