# WordWagers

A decentralized prediction market platform built on Base, where users can bet on trending words and controversial language usage.

## 🚀 Features

### Core Functionality
- **Live Prediction Feed**: Real-time display of active prediction markets with market sentiment
- **Prediction Creation**: Intuitive interface for creating new word-based predictions
- **User Profiles**: Track prediction history, win rates, and reputation scores
- **Leaderboards**: Competitive rankings based on performance
- **Social Sharing**: Share predictions and results on Farcaster and X
- **Wallet Integration**: Seamless Base network wallet connection

### Technical Features
- Built with Next.js 14 and TypeScript
- Tailwind CSS for responsive design
- Wagmi for Web3 wallet integration
- Base network blockchain integration
- Farcaster Hub API integration
- Production-ready API architecture

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Web3**: Wagmi, Viem, Base Network
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/vistara-apps/c5aa1928-8d7d-4a0b-8f28-7d4aa63260b6.git
cd wordwagers
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables:
```env
NEXT_PUBLIC_API_URL=https://api.wordwagers.com
NEXT_PUBLIC_FARCASTER_HUB_URL=https://hub.pinata.cloud/v1
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
app/
├── components/
│   ├── ui/                    # Reusable UI components
│   ├── AppShell.tsx          # Main app layout
│   ├── CreatePrediction.tsx  # Prediction creation form
│   ├── Leaderboard.tsx       # User rankings
│   ├── LivePredictionFeed.tsx # Main prediction feed
│   ├── Navigation.tsx        # Bottom navigation
│   ├── ThemeProvider.tsx     # Theme management
│   ├── UserProfile.tsx       # User profile display
│   ├── WalletConnect.tsx     # Wallet connection
│   └── WalletProvider.tsx    # Web3 wallet context
├── lib/
│   ├── api/                  # API functions
│   └── utils.ts              # Utility functions
├── types/                    # TypeScript type definitions
├── globals.css               # Global styles and themes
├── layout.tsx               # Root layout
└── page.tsx                 # Main page
```

## 🎨 Design System

### Themes
- **Base**: Default blue theme optimized for Base network
- **Celo**: Yellow/gold theme
- **Solana**: Purple theme
- **Coinbase**: Orange theme

### Components
- Responsive design with mobile-first approach
- Consistent spacing and typography
- Accessible UI components
- Dark/light mode support

## 🔗 API Integration

### Farcaster Hub API
- User profile data retrieval
- Social graph integration
- Cast posting capabilities

### Base Network
- Smart contract interactions
- Transaction handling
- Wallet connections

### External APIs
- Word trending data (configurable)
- Social media monitoring
- News and content APIs

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Manual Deployment
```bash
npm run build
npm start
```

## 📱 Usage

### For Users
1. **Connect Wallet**: Use MetaMask, Coinbase Wallet, or any Web3 wallet
2. **Browse Predictions**: View active prediction markets in the live feed
3. **Place Wagers**: Bet on predictions with micro-transactions
4. **Create Predictions**: Submit new word-based prediction markets
5. **Track Performance**: Monitor your profile and leaderboard ranking
6. **Share Results**: Post achievements on social media

### For Developers
- All components are modular and reusable
- TypeScript provides full type safety
- API functions are centralized in `/lib/api/`
- Theme system supports easy customization
- Wallet integration is abstracted for easy extension

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This is a prediction market platform. Users should understand the risks involved in speculative trading. Always bet responsibly and within your means.

## 📞 Support

For support or questions:
- Create an issue on GitHub
- Join our Discord community
- Check the documentation

---

Built with ❤️ for the Base ecosystem

