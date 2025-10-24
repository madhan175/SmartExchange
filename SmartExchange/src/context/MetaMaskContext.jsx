import React, { createContext, useContext, useState, useEffect } from 'react'
import { ethers } from 'ethers'

const MetaMaskContext = createContext()

export const useMetaMask = () => {
  const context = useContext(MetaMaskContext)
  if (!context) {
    throw new Error('useMetaMask must be used within a MetaMaskProvider')
  }
  return context
}

export const MetaMaskProvider = ({ children }) => {
  const [account, setAccount] = useState(null)
  const [provider, setProvider] = useState(null)
  const [signer, setSigner] = useState(null)
  const [balance, setBalance] = useState('0')
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState(null)
  const [network, setNetwork] = useState(null)

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window !== 'undefined' && window.ethereum && window.ethereum.isMetaMask
  }

  // Get current network info
  const getNetworkInfo = async (provider) => {
    try {
      const network = await provider.getNetwork()
      return {
        chainId: network.chainId.toString(),
        name: network.name,
        ensAddress: network.ensAddress
      }
    } catch (error) {
      console.error('Error getting network info:', error)
      return null
    }
  }

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      setError('MetaMask is not installed. Please install MetaMask to continue.')
      return false
    }

    setIsConnecting(true)
    setError(null)

    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })

      if (accounts.length > 0) {
        const web3Provider = new ethers.BrowserProvider(window.ethereum)
        const web3Signer = await web3Provider.getSigner()
        const accountAddress = accounts[0]
        const accountBalance = await web3Provider.getBalance(accountAddress)
        const networkInfo = await getNetworkInfo(web3Provider)

        setAccount(accountAddress)
        setProvider(web3Provider)
        setSigner(web3Signer)
        setBalance(ethers.formatEther(accountBalance))
        setIsConnected(true)
        setNetwork(networkInfo)

        // Set up event listeners
        setupEventListeners()

        return true
      }
    } catch (error) {
      console.error('Error connecting to MetaMask:', error)
      setError('Failed to connect to MetaMask. Please try again.')
      return false
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null)
    setProvider(null)
    setSigner(null)
    setBalance('0')
    setIsConnected(false)
    setNetwork(null)
    setError(null)
  }

  // Send transaction
  const sendTransaction = async (to, amount, data = null) => {
    if (!signer || !isConnected) {
      throw new Error('Wallet not connected')
    }

    try {
      const tx = {
        to,
        value: ethers.parseEther(amount.toString()),
        ...(data && { data })
      }

      const transaction = await signer.sendTransaction(tx)
      return transaction
    } catch (error) {
      console.error('Error sending transaction:', error)
      throw error
    }
  }

  // Get formatted balance
  const getFormattedBalance = () => {
    if (!balance) return '0.00'
    return parseFloat(balance).toFixed(4)
  }

  // Get shortened address
  const getShortenedAddress = () => {
    if (!account) return ''
    return `${account.slice(0, 6)}...${account.slice(-4)}`
  }

  // Set up event listeners for account and network changes
  const setupEventListeners = () => {
    if (window.ethereum) {
      // Listen for account changes
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          disconnectWallet()
        } else {
          // Reconnect with new account
          connectWallet()
        }
      })

      // Listen for network changes
      window.ethereum.on('chainChanged', () => {
        // Reload the page to update network info
        window.location.reload()
      })
    }
  }

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (isMetaMaskInstalled()) {
        try {
          const accounts = await window.ethereum.request({
            method: 'eth_accounts'
          })
          
          if (accounts.length > 0) {
            const web3Provider = new ethers.BrowserProvider(window.ethereum)
            const web3Signer = await web3Provider.getSigner()
            const accountBalance = await web3Provider.getBalance(accounts[0])
            const networkInfo = await getNetworkInfo(web3Provider)

            setAccount(accounts[0])
            setProvider(web3Provider)
            setSigner(web3Signer)
            setBalance(ethers.formatEther(accountBalance))
            setIsConnected(true)
            setNetwork(networkInfo)

            setupEventListeners()
          }
        } catch (error) {
          console.error('Error checking connection:', error)
        }
      }
    }

    checkConnection()
  }, [])

  const value = {
    account,
    provider,
    signer,
    balance,
    isConnected,
    isConnecting,
    error,
    network,
    connectWallet,
    disconnectWallet,
    sendTransaction,
    getFormattedBalance,
    getShortenedAddress,
    isMetaMaskInstalled
  }

  return (
    <MetaMaskContext.Provider value={value}>
      {children}
    </MetaMaskContext.Provider>
  )
}
