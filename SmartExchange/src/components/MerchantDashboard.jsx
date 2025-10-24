import React, { useState } from 'react'
import { 
  Search, 
  QrCode, 
  TrendingUp, 
  Package, 
  Users, 
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  ShoppingCart,
  CreditCard,
  Store,
  Calendar,
  Download,
  Eye,
  X
} from 'lucide-react'
import WalletConnect from './WalletConnect'
import PaymentModal from './PaymentModal'
import { useWallet } from '../hooks/useMetaMask'
import './MerchantDashboard.css'

const MerchantDashboard = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showQRModal, setShowQRModal] = useState(false)
  const [qrCode, setQrCode] = useState('')
  const { isConnected, account } = useWallet()

  const recentTransactions = [
    { id: 1, customer: 'John Doe', amount: '$45.50', time: '10:30 AM', status: 'completed', hash: '0x1234...5678' },
    { id: 2, customer: 'Jane Smith', amount: '$23.75', time: '10:15 AM', status: 'completed', hash: '0x2345...6789' },
    { id: 3, customer: 'Mike Johnson', amount: '$67.25', time: '9:45 AM', status: 'pending', hash: '0x3456...7890' },
    { id: 4, customer: 'Sarah Wilson', amount: '$12.00', time: '9:30 AM', status: 'completed', hash: '0x4567...8901' }
  ]

  const handleQuickAction = (action) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    switch (action) {
      case 'generate-qr':
        generateQRCode()
        break
      case 'process-payment':
        setShowPaymentModal(true)
        break
      case 'inventory':
        alert('Inventory management coming soon!')
        break
      case 'settings':
        alert('Store settings coming soon!')
        break
      default:
        break
    }
  }

  const generateQRCode = () => {
    if (!account) {
      alert('Please connect your wallet first')
      return
    }
    
    // Generate QR code data for payments to this merchant
    const qrData = {
      merchant: account,
      merchantName: 'My Store',
      type: 'payment_request'
    }
    
    setQrCode(JSON.stringify(qrData))
    setShowQRModal(true)
  }

  const quickStats = [
    { label: 'Today\'s Sales', value: '$1,234.50', icon: TrendingUp, color: '#4CAF50' },
    { label: 'Orders', value: '24', icon: ShoppingCart, color: '#2196F3' },
    { label: 'Customers', value: '18', icon: Users, color: '#FF9800' },
    { label: 'Revenue', value: '+12%', icon: BarChart3, color: '#9C27B0' }
  ]

  return (
    <div className="merchant-dashboard">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">
          <span className="time">10:11</span>
          <div className="notification-icon">✈️</div>
        </div>
        <div className="status-right">
          <div className="signal-bars">
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
          <div className="wifi-icon">📶</div>
          <div className="battery-icon">🔋</div>
        </div>
      </div>

      {/* Header */}
      <div className="merchant-header">
        <div className="header-content">
          <div className="merchant-info">
            <h1 className="merchant-name">My Store</h1>
            <p className="merchant-subtitle">Welcome back, Merchant!</p>
            <WalletConnect className="wallet-connect-merchant" />
          </div>
          <div className="header-actions">
            <button className="header-btn">
              <Bell size={20} />
            </button>
            <button className="header-btn">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-bar">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search transactions, customers..." 
            className="search-input"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="stats-section">
        <div className="stats-grid">
          {quickStats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                <stat.icon size={20} color="white" />
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <div className="action-button primary" onClick={() => handleQuickAction('generate-qr')}>
          <QrCode className="action-icon" size={24} />
          <span className="action-text">Generate QR</span>
        </div>
        <div className="action-button" onClick={() => handleQuickAction('process-payment')}>
          <CreditCard className="action-icon" size={24} />
          <span className="action-text">Process Payment</span>
        </div>
        <div className="action-button" onClick={() => handleQuickAction('inventory')}>
          <Package className="action-icon" size={24} />
          <span className="action-text">Manage Inventory</span>
        </div>
        <div className="action-button" onClick={() => handleQuickAction('settings')}>
          <Store className="action-icon" size={24} />
          <span className="action-text">Store Settings</span>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="transactions-section">
        <div className="section-header">
          <h3 className="section-title">Recent Transactions</h3>
          <button className="view-all-btn">
            <Eye size={16} />
            View All
          </button>
        </div>
        
        <div className="transactions-list">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-info">
                <div className="customer-info">
                  <div className="customer-avatar">
                    {transaction.customer.charAt(0)}
                  </div>
                  <div className="transaction-details">
                    <div className="customer-name">{transaction.customer}</div>
                    <div className="transaction-time">{transaction.time}</div>
                  </div>
                </div>
                <div className="transaction-amount">
                  <div className="amount">{transaction.amount}</div>
                  <div className={`status ${transaction.status}`}>
                    {transaction.status}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Actions */}
      <div className="additional-actions">
        <div className="additional-button">
          <Calendar className="additional-icon" size={20} />
          <span>Schedule Report</span>
        </div>
        <div className="additional-button">
          <Download className="additional-icon" size={20} />
          <span>Export Data</span>
        </div>
        <div className="additional-button">
          <BarChart3 className="additional-icon" size={20} />
          <span>Analytics</span>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">
        <div className="nav-item active">
          <div className="nav-icon active">
            <Store size={24} />
          </div>
          <span className="nav-label">Dashboard</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon">
            <CreditCard size={24} />
            <div className="new-badge">Live</div>
          </div>
          <span className="nav-label">Payments</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon">
            <BarChart3 size={24} />
          </div>
          <span className="nav-label">Analytics</span>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
      />

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="modal-overlay">
          <div className="qr-modal">
            <div className="modal-header">
              <h3>Payment QR Code</h3>
              <button className="close-btn" onClick={() => setShowQRModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="qr-content">
              <div className="qr-code-placeholder">
                <QrCode size={120} />
                <p>QR Code for payments to your store</p>
                <div className="qr-data">
                  <code>{qrCode}</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MerchantDashboard
