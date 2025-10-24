import React, { useState } from 'react'
import { X, Send, AlertCircle, CheckCircle } from 'lucide-react'
import { useTransactions, useWallet } from '../hooks/useMetaMask'
import './PaymentModal.css'

const PaymentModal = ({ isOpen, onClose, recipient = '', presetAmount = null }) => {
  const [amount, setAmount] = useState(presetAmount || '')
  const [toAddress, setToAddress] = useState(recipient)
  const [memo, setMemo] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [txHash, setTxHash] = useState('')
  const [error, setError] = useState('')
  
  const { sendPayment } = useTransactions()
  const { isConnected, getFormattedBalance, balance } = useWallet()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!isConnected) {
      setError('Please connect your wallet first')
      return
    }

    if (!amount || !toAddress) {
      setError('Please fill in all required fields')
      return
    }

    if (parseFloat(amount) <= 0) {
      setError('Amount must be greater than 0')
      return
    }

    if (parseFloat(amount) > parseFloat(balance)) {
      setError('Insufficient balance')
      return
    }

    setIsProcessing(true)
    setError('')

    try {
      const transaction = await sendPayment(toAddress, amount)
      setTxHash(transaction.hash)
    } catch (err) {
      setError(err.message || 'Transaction failed')
    } finally {
      setIsProcessing(false)
    }
  }

  const resetForm = () => {
    setAmount(presetAmount || '')
    setToAddress(recipient)
    setMemo('')
    setError('')
    setTxHash('')
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="payment-modal">
        <div className="modal-header">
          <h2>Send Payment</h2>
          <button className="close-btn" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-content">
          {txHash ? (
            <div className="success-state">
              <CheckCircle className="success-icon" size={48} />
              <h3>Payment Sent!</h3>
              <p>Transaction Hash:</p>
              <div className="tx-hash">
                <a 
                  href={`https://etherscan.io/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tx-link"
                >
                  {txHash.slice(0, 10)}...{txHash.slice(-8)}
                </a>
              </div>
              <button className="done-btn" onClick={handleClose}>
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label htmlFor="amount">Amount (ETH)</label>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.001"
                  min="0"
                  required
                />
                <div className="balance-info">
                  Balance: {getFormattedBalance()} ETH
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="toAddress">To Address</label>
                <input
                  type="text"
                  id="toAddress"
                  value={toAddress}
                  onChange={(e) => setToAddress(e.target.value)}
                  placeholder="0x..."
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="memo">Memo (Optional)</label>
                <input
                  type="text"
                  id="memo"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="Add a note..."
                />
              </div>

              {error && (
                <div className="error-message">
                  <AlertCircle className="error-icon" size={16} />
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="send-btn"
                disabled={isProcessing || !isConnected}
              >
                {isProcessing ? (
                  <>
                    <div className="loading-spinner"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Send className="send-icon" size={16} />
                    Send Payment
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default PaymentModal
