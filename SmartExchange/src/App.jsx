import React, { useState } from 'react'
import UserDashboard from './components/UserDashboard'
import MerchantDashboard from './components/MerchantDashboard'
import { MetaMaskProvider } from './context/MetaMaskContext'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('user') // 'user' or 'merchant'

  return (
    <MetaMaskProvider>
      <div className="app">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${currentView === 'user' ? 'active' : ''}`}
            onClick={() => setCurrentView('user')}
          >
            User Dashboard
          </button>
          <button 
            className={`toggle-btn ${currentView === 'merchant' ? 'active' : ''}`}
            onClick={() => setCurrentView('merchant')}
          >
            Merchant Dashboard
          </button>
        </div>
        
        {currentView === 'user' ? <UserDashboard /> : <MerchantDashboard />}
      </div>
    </MetaMaskProvider>
  )
}

export default App
