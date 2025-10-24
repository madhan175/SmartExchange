import React from 'react'
import { Wallet, AlertCircle, Loader } from 'lucide-react'
import { useWallet } from '../hooks/useMetaMask'
import './WalletConnect.css'

const WalletConnect = ({ className = '' }) => {
  const {
    account,
    isConnected,
    isConnecting,
    error,
    connectWallet,
    disconnectWallet,
    getShortenedAddress,
    getFormattedBalance,
    isMetaMaskInstalled
  } = useWallet()

  if (!isMetaMaskInstalled()) {
    return (
      <div className={`wallet-connect install-metamask ${className}`}>
        <AlertCircle className="alert-icon" size={20} />
        <div className="install-text">
          <p>MetaMask not installed</p>
          <a 
            href="https://metamask.io/download/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="install-link"
          >
            Install MetaMask
          </a>
        </div>
      </div>
    )
  }

  if (isConnected) {
    return (
      <div className={`wallet-connect connected ${className}`}>
        <div className="wallet-info">
          <div className="wallet-address">
            <Wallet className="wallet-icon" size={16} />
            <span>{getShortenedAddress()}</span>
          </div>
          <div className="wallet-balance">
            {getFormattedBalance()} ETH
          </div>
        </div>
        <button 
          className="disconnect-btn"
          onClick={disconnectWallet}
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className={`wallet-connect ${className}`}>
      {error && (
        <div className="error-message">
          <AlertCircle className="error-icon" size={16} />
          <span>{error}</span>
        </div>
      )}
      <button 
        className="connect-btn"
        onClick={connectWallet}
        disabled={isConnecting}
      >
        {isConnecting ? (
          <>
            <Loader className="loading-icon" size={16} />
            Connecting...
          </>
        ) : (
          <>
            <Wallet className="wallet-icon" size={16} />
            Connect Wallet
          </>
        )}
      </button>
    </div>
  )
}

export default WalletConnect
