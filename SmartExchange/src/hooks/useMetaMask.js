import { useMetaMask } from '../context/MetaMaskContext'

export const useWallet = () => {
  const {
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
  } = useMetaMask()

  return {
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
}

export const useTransactions = () => {
  const { sendTransaction, isConnected } = useMetaMask()

  const sendPayment = async (recipient, amount) => {
    if (!isConnected) {
      throw new Error('Please connect your wallet first')
    }

    try {
      const tx = await sendTransaction(recipient, amount)
      return tx
    } catch (error) {
      console.error('Payment failed:', error)
      throw error
    }
  }

  const sendQRPayment = async (qrData) => {
    // Parse QR code data to extract recipient and amount
    try {
      const { recipient, amount } = JSON.parse(qrData)
      return await sendPayment(recipient, amount)
    } catch (error) {
      throw new Error('Invalid QR code data')
    }
  }

  return {
    sendPayment,
    sendQRPayment
  }
}
