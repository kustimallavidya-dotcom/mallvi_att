import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import LockScreen from './screens/LockScreen'
import SetupScreen from './screens/SetupScreen'
import Dashboard from './screens/Dashboard'
import WrestlerList from './screens/WrestlerList'
import WrestlerForm from './screens/WrestlerForm'
import AttendanceScreen from './screens/AttendanceScreen'
import ReportScreen from './screens/ReportScreen'
import Layout from './components/Layout'
import InstallPrompt from './components/InstallPrompt'

export default function App() {
  const [authState, setAuthState] = useState('checking') // checking | locked | setup | ready

  useEffect(() => {
    const pin = localStorage.getItem('pin')
    const setupComplete = localStorage.getItem('setup_complete')

    if (!pin) {
      setAuthState('set_pin')
    } else if (!setupComplete) {
      setAuthState('setup')
    } else {
      setAuthState('locked')
    }
  }, [])

  const handlePinSet = () => {
    const setupComplete = localStorage.getItem('setup_complete')
    if (!setupComplete) {
      setAuthState('setup')
    } else {
      setAuthState('ready')
    }
  }

  const handlePinUnlock = () => {
    setAuthState('ready')
  }

  const handleSetupComplete = () => {
    setAuthState('ready')
  }

  if (authState === 'checking') {
    return (
      <div className="min-h-dvh bg-cosmic-bg flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cosmic-neon/40 border-t-cosmic-neon rounded-full animate-spin" />
      </div>
    )
  }

  if (authState === 'set_pin') {
    return <LockScreen mode="set" onSuccess={handlePinSet} />
  }

  if (authState === 'locked') {
    return <LockScreen mode="verify" onSuccess={handlePinUnlock} />
  }

  if (authState === 'setup') {
    return <SetupScreen onComplete={handleSetupComplete} />
  }

  return (
    <>
      <InstallPrompt />
      <AnimatePresence mode="wait">
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/wrestlers" element={<WrestlerList />} />
            <Route path="/attendance" element={<AttendanceScreen />} />
            <Route path="/report" element={<ReportScreen />} />
          </Route>
          <Route path="/wrestlers/add" element={<WrestlerForm />} />
          <Route path="/wrestlers/edit/:id" element={<WrestlerForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
