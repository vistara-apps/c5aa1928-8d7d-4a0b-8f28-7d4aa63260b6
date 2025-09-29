import { Prediction, User, LeaderboardEntry, ApiResponse } from '../../types'

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.wordwagers.com'
const HUB_API_URL = 'https://hub.pinata.cloud/v1'
const BASE_RPC_URL = 'https://mainnet.base.org'

// Mock API functions (in production, these would make real API calls)

// Farcaster Hub API integration
export async function getFarcasterUser(fid: number): Promise<ApiResponse<any>> {
  try {
    // In production, this would call the actual Farcaster Hub API
    // const response = await fetch(`${HUB_API_URL}/verifications?fid=${fid}`)
    // const data = await response.json()

    // Mock response for now
    return {
      success: true,
      data: {
        fid,
        username: `user${fid}`,
        displayName: `User ${fid}`,
        profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${fid}`,
        verifiedAddresses: [`0x${Math.random().toString(16).substr(2, 40)}`]
      }
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch Farcaster user data'
    }
  }
}

// Base blockchain interaction (simplified)
export async function submitWager(
  predictionId: string,
  amount: number,
  direction: 'positive' | 'negative'
): Promise<ApiResponse<string>> {
  try {
    // In production, this would:
    // 1. Connect to user's wallet
    // 2. Create transaction to prediction contract
    // 3. Submit transaction to Base network
    // 4. Return transaction hash

    // Mock implementation
    const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`

    return {
      success: true,
      data: mockTxHash
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to submit wager transaction'
    }
  }
}

// Prediction data APIs
export async function getActivePredictions(): Promise<ApiResponse<Prediction[]>> {
  try {
    // Mock data - in production this would fetch from your backend
    const mockPredictions: Prediction[] = [
      {
        predictionId: '1',
        title: 'Will "AI" trend on Twitter this week?',
        description: 'Prediction on whether the term "AI" will show significant trending activity on Twitter/X platform.',
        startTime: new Date(),
        endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'active',
        entryFee: 0.01,
        potentialPayout: 0.018,
        currentMarketSentiment: 65,
        creatorId: 'admin',
        totalWagers: 42,
        positiveWagers: 27,
        negativeWagers: 15
      },
      {
        predictionId: '2',
        title: 'Will "crypto" be flagged 50+ times?',
        description: 'Will the word "crypto" trigger content warnings or be flagged more than 50 times across social platforms?',
        startTime: new Date(),
        endTime: new Date(Date.now() + 5 * 60 * 60 * 1000),
        status: 'active',
        entryFee: 0.005,
        potentialPayout: 0.009,
        currentMarketSentiment: 45,
        creatorId: 'admin',
        totalWagers: 28,
        positiveWagers: 12,
        negativeWagers: 16
      }
    ]

    return {
      success: true,
      data: mockPredictions
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch predictions'
    }
  }
}

export async function getLeaderboard(): Promise<ApiResponse<LeaderboardEntry[]>> {
  try {
    // Mock leaderboard data
    const mockLeaderboard: LeaderboardEntry[] = [
      {
        rank: 1,
        userId: 'user001',
        name: 'Sarah Johnson',
        reputationScore: 98,
        totalWon: 0.245,
        winRate: 89,
        predictionsCount: 45
      },
      {
        rank: 2,
        userId: 'user002',
        name: 'Mike Chen',
        reputationScore: 95,
        totalWon: 0.198,
        winRate: 82,
        predictionsCount: 38
      }
    ]

    return {
      success: true,
      data: mockLeaderboard
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch leaderboard'
    }
  }
}

export async function getUserProfile(userId: string): Promise<ApiResponse<User>> {
  try {
    // Mock user data
    const mockUser: User = {
      userId,
      fName: 'Alex Chen',
      profilePicUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`,
      predictionHistory: [
        {
          predictionId: '1',
          title: 'Will "AI" trend?',
          outcome: 'won',
          amount: 0.01,
          payout: 0.018,
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        }
      ],
      reputationScore: 85,
      leaderboardRank: 42
    }

    return {
      success: true,
      data: mockUser
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch user profile'
    }
  }
}

export async function createPrediction(predictionData: any): Promise<ApiResponse<string>> {
  try {
    // In production, this would submit to your backend/smart contract
    const mockPredictionId = `pred_${Date.now()}`

    return {
      success: true,
      data: mockPredictionId
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to create prediction'
    }
  }
}

// Word trending data (external API placeholder)
export async function getWordTrendingData(word: string): Promise<ApiResponse<any>> {
  try {
    // In production, this would integrate with:
    // - Twitter API
    // - Google Trends API
    // - Social media monitoring services

    // Mock response
    return {
      success: true,
      data: {
        word,
        trendScore: Math.floor(Math.random() * 100),
        controversyScore: Math.floor(Math.random() * 100),
        timestamp: new Date()
      }
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch trending data'
    }
  }
}

