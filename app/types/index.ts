// User Entity
export interface User {
  userId: string
  fName: string
  profilePicUrl?: string
  predictionHistory: PredictionHistory[]
  reputationScore: number
  leaderboardRank: number
}

// Prediction Entity
export interface Prediction {
  predictionId: string
  title: string
  description: string
  startTime: Date
  endTime: Date
  outcome?: boolean // true for positive outcome, false for negative
  status: 'active' | 'resolved' | 'cancelled'
  entryFee: number
  potentialPayout: number
  currentMarketSentiment: number // percentage (0-100)
  creatorId: string
  totalWagers: number
  positiveWagers: number
  negativeWagers: number
}

// Wager Entity
export interface Wager {
  wagerId: string
  predictionId: string
  userId: string
  amount: number
  userPrediction: 'positive' | 'negative' | 'neutral'
  timestamp: Date
}

// Word Trending Data Entity
export interface WordTrendingData {
  word: string
  timestamp: Date
  trendScore: number
  controversyScore: number
}

// Prediction History (for user profiles)
export interface PredictionHistory {
  predictionId: string
  title: string
  outcome: 'won' | 'lost' | 'pending'
  amount: number
  payout: number
  timestamp: Date
}

// Leaderboard Entry
export interface LeaderboardEntry {
  rank: number
  userId: string
  name: string
  profilePicUrl?: string
  reputationScore: number
  totalWon: number
  winRate: number
  predictionsCount: number
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// Farcaster types (simplified)
export interface FarcasterUser {
  fid: number
  username: string
  displayName: string
  profilePicture?: string
  verifiedAddresses: string[]
}

// Base transaction types
export interface BaseTransaction {
  hash: string
  from: string
  to: string
  value: string
  gasPrice: string
  gasLimit: string
  data?: string
}

// Prediction creation form
export interface CreatePredictionForm {
  title: string
  description: string
  keywords: string
  timeframe: string // in days
  entryFee: string
  expectedOutcome: 'trend' | 'flagged' | 'usage' | 'controversy'
}

