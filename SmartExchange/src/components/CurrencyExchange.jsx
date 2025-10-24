import React, { useState } from 'react'
import { ArrowRightLeft, TrendingUp, Globe } from 'lucide-react'
import './CurrencyExchange.css'

const CurrencyExchange = ({ isOpen, onClose }) => {
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [amount, setAmount] = useState('')
  const [exchangeRate, setExchangeRate] = useState(0.85)

  const currencies = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸', symbol: '$' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', symbol: '¥' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$' },
    { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹' },
    { code: 'ETH', name: 'Ethereum', flag: '⚡', symbol: 'ETH' }
  ]

  const convertedAmount = amount ? (parseFloat(amount) * exchangeRate).toFixed(2) : '0.00'

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setExchangeRate(1 / exchangeRate)
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="currency-exchange-modal">
        <div className="modal-header">
          <div className="header-content">
            <Globe className="header-icon" size={24} />
            <h2>Global Currency Exchange</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-content">
          <div className="exchange-container">
            {/* From Currency */}
            <div className="currency-input-group">
              <label className="currency-label">From</label>
              <div className="currency-input">
                <div className="currency-selector">
                  <span className="currency-flag">
                    {currencies.find(c => c.code === fromCurrency)?.flag}
                  </span>
                  <select 
                    value={fromCurrency} 
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="currency-dropdown"
                  >
                    {currencies.map(currency => (
                      <option key={currency.code} value={currency.code}>
                        {currency.code} - {currency.name}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="amount-input"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="swap-container">
              <button className="swap-btn" onClick={handleSwap}>
                <ArrowRightLeft size={20} />
              </button>
            </div>

            {/* To Currency */}
            <div className="currency-input-group">
              <label className="currency-label">To</label>
              <div className="currency-input">
                <div className="currency-selector">
                  <span className="currency-flag">
                    {currencies.find(c => c.code === toCurrency)?.flag}
                  </span>
                  <select 
                    value={toCurrency} 
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="currency-dropdown"
                  >
                    {currencies.map(currency => (
                      <option key={currency.code} value={currency.code}>
                        {currency.code} - {currency.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="converted-amount">
                  {currencies.find(c => c.code === toCurrency)?.symbol}{convertedAmount}
                </div>
              </div>
            </div>

            {/* Exchange Rate Info */}
            <div className="exchange-rate-info">
              <div className="rate-display">
                <TrendingUp className="trend-icon" size={16} />
                <span>Exchange Rate: 1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}</span>
              </div>
              <div className="rate-update">
                Last updated: Just now
              </div>
            </div>

            {/* Action Buttons */}
            <div className="exchange-actions">
              <button className="exchange-btn primary">
                Convert Currency
              </button>
              <button className="exchange-btn secondary">
                Send Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrencyExchange
