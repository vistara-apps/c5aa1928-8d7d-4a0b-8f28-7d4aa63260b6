# WordWagers

Bet on the words that move the world. A platform for users to make predictions on trending words and controversial language usage, fostering a fun and competitive environment.

## Features

- **Live Prediction Feed**: Real-time predictions on trending words and language usage
- **Micro-transactions**: Low-friction betting with small entry fees
- **User Profiles**: Track prediction history, win rates, and reputation scores
- **Leaderboards**: Competitive rankings based on performance
- **Social Sharing**: Share predictions and results on Farcaster and X
- **Farcaster Frame Integration**: Seamless experience within Farcaster

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base Network
- **Smart Contracts**: Solidity
- **Frame Integration**: Farcaster Frame SDK
- **Wallet Integration**: Wagmi, RainbowKit

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── frame/         # Farcaster Frame endpoints
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   └── ...           # Feature components
│   └── page.tsx          # Main page
├── contracts/            # Smart contracts
├── lib/                  # Utility functions and types
└── public/               # Static assets
```

## Smart Contracts

The platform uses a prediction market smart contract deployed on Base:

- `WordWagers.sol`: Main prediction market contract handling wager creation, resolution, and payouts

## API Endpoints

- `GET/POST /api/frame`: Farcaster Frame handler
- `GET /api/frame/image`: Frame image generator

## Design System

WordWagers uses a custom design system with:
- Primary color: Blue (#3B82F6)
- Accent color: Cyan (#06B6D4)
- Background: Light gray (#F8FAFC)
- Border radius: 0.5rem
- Typography: Inter font family

## Deployment

The app is designed to work as a Farcaster Frame and can be deployed to Vercel or any Next.js-compatible hosting platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

