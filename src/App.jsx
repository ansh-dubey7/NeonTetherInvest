import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import DashboardLayout from './pages/Dashboard/DashboardLayout'
import DashboardHome from './pages/Dashboard/DashboardHome'
import Deposits from './pages/Dashboard/Deposits'
import Withdraw from './pages/Dashboard/Withdraw'
import Referral from './pages/Dashboard/Referral'
import Wallets from './pages/Dashboard/Wallets'
import Account from './pages/Dashboard/Account'
import SpinAndWin from './pages/Dashboard/SpinAndWin'
import Support from './pages/Dashboard/Support'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const Layout = ({ children }) => {
  const location = useLocation()
  const hideNavbarFooter = location.pathname === '/login' || location.pathname === '/signup' || location.pathname.startsWith('/dashboard')

  return (
    <>
      {!hideNavbarFooter && <Navbar />}
      {children}
      {!hideNavbarFooter && <Footer />}
    </>
  )
}

const App = () => {
  return (
    <Router>
      <div className="bg-[#0A0F1E]">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Dashboard Routes */}
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="deposit" element={<Deposits />} />
              <Route path="withdraw" element={<Withdraw />} />
              <Route path="referral" element={<Referral />} />
              <Route path="wallets" element={<Wallets />} />
              <Route path="account" element={<Account />} />
              <Route path="spin" element={<SpinAndWin />} />
              <Route path="support" element={<Support />} />
            </Route>
          </Routes>
        </Layout>
      </div>
    </Router>
  )
}

export default App