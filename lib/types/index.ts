export interface User {
  userId: string;
  fName: string;
  profilePicUrl: string;
  predictionHistory: Prediction[];
  reputationScore: number;
  leaderboardRank: number;
}

export interface Prediction {
  predictionId: string;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  outcome: 'positive' | 'negative' | 'neutral' | null;
  status: 'active' | 'resolved' | 'cancelled';
  entryFee: number;
  potentialPayout: number;
  currentMarketSentiment: {
    positive: number;
    negative: number;
    neutral: number;
  };
  creator: User;
  totalWagered: number;
  createdAt: Date;
}

export interface Wager {
  wagerId: string;
  predictionId: string;
  userId: string;
  amount: number;
  userPrediction: 'positive' | 'negative' | 'neutral';
  timestamp: Date;
  transactionHash?: string;
}

export interface WordTrendingData {
  word: string;
  timestamp: Date;
  trendScore: number;
  controversyScore: number;
}

export interface LeaderboardEntry {
  user: User;
  totalWagered: number;
  totalWon: number;
  winRate: number;
  currentRank: number;
}

export interface PredictionMarket {
  prediction: Prediction;
  userWager?: Wager;
  timeRemaining: number;
  isActive: boolean;
}

