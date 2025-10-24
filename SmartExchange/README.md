# StablePay - Modern International Payment Platform

A cutting-edge mobile payment application with MetaMask integration, featuring global transaction capabilities, modern UI/UX design, and separate dashboards for users and merchants. Built with React, Vite, and Web3 technologies for seamless international payments.

## 🚀 Features

### User Dashboard
- **MetaMask Integration**: Connect wallet, view balance, send payments globally
- **Global Search & Pay**: Quick search to pay friends and merchants worldwide
- **International Promotional Section**: Global payments with attractive visuals
- **Quick Actions**: 
  - Scan QR codes for instant payments
  - Send globally with MetaMask transactions
  - Real-time exchange rates
  - Bill pay and utilities
- **Additional Features**:
  - NFC Pay for contactless transactions
  - Add global recipients
  - Global wallet ID management
- **People Section**: Quick access to international contacts with MetaMask addresses
- **Bottom Navigation**: Home, Global Payments, and Profile sections

### Merchant Dashboard
- **MetaMask Integration**: Connect wallet, generate payment QR codes
- **Business Overview**: Sales stats and key metrics
- **Quick Actions**:
  - Generate QR codes for payments (MetaMask integration)
  - Process payments
  - Manage inventory
  - Store settings
- **Recent Transactions**: Live transaction feed with customer details and transaction hashes
- **Analytics**: Revenue tracking and performance metrics
- **Additional Tools**:
  - Schedule reports
  - Export data
  - Analytics dashboard

## 🔗 MetaMask Integration Features

### Wallet Connection
- **Connect/Disconnect**: Seamless MetaMask wallet connection
- **Balance Display**: Real-time ETH balance showing
- **Account Management**: Display shortened wallet addresses
- **Network Detection**: Automatic network information display

### International Transaction Features
- **Global Payments**: Send ETH to any wallet address worldwide
- **Multi-Currency Support**: Support for major world currencies
- **Real-time Exchange Rates**: Live currency conversion rates
- **Transaction History**: View transaction hashes and details
- **QR Code Payments**: Generate and scan QR codes for payments
- **Real-time Updates**: Automatic balance and connection status updates

### Security Features
- **Error Handling**: Comprehensive error handling for failed transactions
- **Connection Validation**: Automatic validation of wallet connection
- **Transaction Confirmation**: MetaMask popup confirmations for all transactions
- **Global Compliance**: International payment security standards

## 🌍 International Features

### Currency Exchange
- **Multi-Currency Support**: USD, EUR, GBP, JPY, CAD, AUD, CHF, CNY, INR, ETH
- **Real-time Rates**: Live exchange rate updates
- **Currency Conversion**: Instant currency conversion with MetaMask
- **Global Payment Network**: Support for international transactions

### Modern UI/UX Design
- **Glassmorphism**: Modern glass-like design with backdrop blur effects
- **Gradient Animations**: Smooth gradient animations and transitions
- **Responsive Design**: Optimized for all device sizes
- **Interactive Elements**: Hover effects and micro-interactions
- **International Ready**: Multi-language support ready

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn
- MetaMask browser extension installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3001` (or the port shown in terminal)

### MetaMask Setup

1. **Install MetaMask**: Make sure you have the MetaMask browser extension installed
2. **Connect Wallet**: Click "Connect Wallet" in the app to connect your MetaMask wallet
3. **Switch Networks**: Ensure you're on the correct network (Ethereum mainnet or testnet)
4. **Fund Wallet**: Make sure your wallet has some ETH for testing transactions

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── UserDashboard.jsx       # User dashboard component
│   ├── UserDashboard.css       # User dashboard styles
│   ├── MerchantDashboard.jsx   # Merchant dashboard component
│   └── MerchantDashboard.css   # Merchant dashboard styles
├── App.jsx                     # Main app component
├── App.css                     # App styles
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

## Design Features

- **Mobile-First**: Optimized for mobile devices with responsive design
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Color Scheme**: Professional blue and white theme with accent colors
- **Icons**: Lucide React icons for consistent visual language
- **Typography**: Clean, readable fonts with proper hierarchy

## Technology Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **Ethers.js**: Web3 library for Ethereum interactions
- **MetaMask**: Browser wallet integration
- **Lucide React**: Beautiful, customizable icons
- **CSS3**: Modern styling with flexbox and grid
- **Responsive Design**: Mobile-first approach

## 📁 Project Structure

```
src/
├── components/
│   ├── UserDashboard.jsx       # User dashboard with MetaMask integration
│   ├── UserDashboard.css       # User dashboard styles
│   ├── MerchantDashboard.jsx   # Merchant dashboard with MetaMask integration
│   ├── MerchantDashboard.css   # Merchant dashboard styles
│   ├── WalletConnect.jsx       # MetaMask wallet connection component
│   ├── WalletConnect.css       # Wallet connection styles
│   ├── PaymentModal.jsx        # Payment transaction modal
│   └── PaymentModal.css        # Payment modal styles
├── context/
│   └── MetaMaskContext.jsx     # MetaMask context provider
├── hooks/
│   └── useMetaMask.js          # Custom MetaMask hooks
├── App.jsx                     # Main app component
├── App.css                     # App styles
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

## 🔧 MetaMask Integration Details

### Context Provider
- **MetaMaskContext**: Centralized state management for wallet connection
- **useMetaMask Hook**: Custom hook for easy access to wallet functionality
- **Automatic Connection**: Checks for existing connections on app load

### Key Components
- **WalletConnect**: Reusable component for connecting/disconnecting wallets
- **PaymentModal**: Modal for sending ETH transactions
- **Transaction Handling**: Complete transaction flow with error handling

### Features Implemented
- ✅ Wallet connection/disconnection
- ✅ Balance display and updates
- ✅ Send ETH transactions
- ✅ Transaction history viewing
- ✅ QR code generation for payments
- ✅ Error handling and validation
- ✅ Network detection
- ✅ Account switching support

## Customization

The app is designed to be easily customizable:

1. **Colors**: Update the color variables in CSS files
2. **Icons**: Replace Lucide icons with your preferred icon library
3. **Layout**: Modify the grid and flexbox layouts as needed
4. **Content**: Update text, images, and data as per your requirements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.
