import React, { useState } from 'react'
import { 
  Search, 
  QrCode, 
  ArrowUp, 
  Building2, 
  Smartphone, 
  Wifi, 
  Plus,
  Home,
  DollarSign,
  User,
  Car,
  Coins,
  Phone
} from 'lucide-react'
import WalletConnect from './WalletConnect'
import PaymentModal from './PaymentModal'
import CurrencyExchange from './CurrencyExchange'
import { useWallet } from '../hooks/useMetaMask'
import './UserDashboard.css'

const UserDashboard = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showCurrencyExchange, setShowCurrencyExchange] = useState(false)
  const [selectedContact, setSelectedContact] = useState(null)
  const { isConnected } = useWallet()

  const contacts = [
    { id: 1, name: 'R. Arumug...', avatar: 'R', color: '#8B4513', address: '0x742d35Cc6634C0532925a3b8D6Ac6E2f7' },
    { id: 2, name: 'Mathan', avatar: 'M', color: '#4CAF50', address: '0x8ba1f109551bD432803012645Hac136c' },
    { id: 3, name: 'Khathir R.V', avatar: 'K', color: '#FF9800', address: '0x9F8F72AA9304c8B593d555F12eF6589c' },
    { id: 4, name: 'Dinesh', avatar: 'D', color: '#E91E63', address: '0x1234567890123456789012345678901234567890' },
    { id: 5, name: 'Mr MADH...', avatar: 'M', color: '#F44336', address: '0x9876543210987654321098765432109876543210' },
    { id: 6, name: 'Natrajj', avatar: 'N', color: '#9E9E9E', address: '0x1111111111111111111111111111111111111111' },
    { id: 7, name: 'Ajaykumar', avatar: 'A', color: '#2196F3', address: '0x2222222222222222222222222222222222222222' },
    { id: 8, name: 'More', avatar: '↓', color: '#FFFFFF', isMore: true }
  ]

  const handleContactClick = (contact) => {
    if (contact.isMore) return
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    setSelectedContact(contact)
    setShowPaymentModal(true)
  }

  const handleQuickAction = (action) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    switch (action) {
      case 'pay':
        setShowPaymentModal(true)
        break
      case 'qr':
        alert('QR Scanner functionality coming soon!')
        break
      case 'transfer':
        setShowCurrencyExchange(true)
        break
      case 'recharge':
        alert('Mobile recharge functionality coming soon!')
        break
      default:
        break
    }
  }

  return (
    <div className="user-dashboard">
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

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-bar">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Send money globally, pay merchants worldwide" 
            className="search-input"
          />
          <WalletConnect className="wallet-connect-compact" />
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="promotional-banner">
        <div className="banner-content">
          <div className="banner-text">
            <h2>Global Payments Made Simple</h2>
            <a href="#" className="apply-link">Send Worldwide</a>
          </div>
          <button className="apply-button">
            <ArrowUp className="arrow-icon" />
          </button>
        </div>
        <div className="banner-illustrations">
          <Car className="illustration car" size={24} />
          <Home className="illustration house" size={24} />
          <div className="character">😎</div>
          <Coins className="illustration coins" size={24} />
          <Phone className="illustration phone" size={24} />
          <DollarSign className="illustration rupee" size={24} />
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="quick-actions">
        <div className="action-button" onClick={() => handleQuickAction('qr')}>
          <QrCode className="action-icon" size={24} />
          <span className="action-text">Scan QR Code</span>
        </div>
        <div className="action-button" onClick={() => handleQuickAction('pay')}>
          <ArrowUp className="action-icon" size={24} />
          <span className="action-text">Send Globally</span>
        </div>
        <div className="action-button" onClick={() => handleQuickAction('transfer')}>
          <Building2 className="action-icon" size={24} />
          <span className="action-text">Exchange Rates</span>
        </div>
        <div className="action-button" onClick={() => handleQuickAction('recharge')}>
          <Smartphone className="action-icon" size={24} />
          <span className="action-text">Bill Pay</span>
        </div>
      </div>

      {/* Additional Action Buttons */}
      <div className="additional-actions">
        <div className="additional-button">
          <Wifi className="additional-icon" size={20} />
          <span>NFC Pay</span>
        </div>
        <div className="additional-button">
          <Plus className="additional-icon" size={20} />
          <span>Add Recipient</span>
        </div>
        <div className="additional-button upi-id">
          <span>Wallet ID: Global</span>
        </div>
      </div>

      {/* People Section */}
      <div className="people-section">
        <h3 className="section-title">People</h3>
        <div className="contacts-grid">
          {contacts.map((contact) => (
            <div 
              key={contact.id} 
              className="contact-item"
              onClick={() => handleContactClick(contact)}
            >
              <div 
                className={`contact-avatar ${contact.isMore ? 'more-avatar' : ''}`}
                style={{ backgroundColor: contact.color }}
              >
                {contact.avatar}
              </div>
              <span className="contact-name">{contact.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">
        <div className="nav-item active">
          <div className="nav-icon active">
            <Home size={24} />
          </div>
          <span className="nav-label">Home</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon">
            <DollarSign size={24} />
            <div className="new-badge">Global</div>
          </div>
          <span className="nav-label">Payments</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon">
            <User size={24} />
          </div>
          <span className="nav-label">Profile</span>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => {
          setShowPaymentModal(false)
          setSelectedContact(null)
        }}
        recipient={selectedContact?.address}
      />

      {/* Currency Exchange Modal */}
      <CurrencyExchange
        isOpen={showCurrencyExchange}
        onClose={() => setShowCurrencyExchange(false)}
      />
    </div>
  )
}

export default UserDashboard
