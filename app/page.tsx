'use client'

import { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { PredictionListItem } from './components/PredictionListItem'
import { UserProfileHeader } from './components/UserProfileHeader'
import { LeaderboardTable } from './components/LeaderboardTable'
import { Button } from './components/ui/button'
import { Prediction, Wager, User, LeaderboardEntry } from '@/lib/types'
import { TrendingUp, User as UserIcon, Trophy } from 'lucide-react'

// Mock data for development
const mockUser: User = {
  userId: '1',
  fName: 'Alex Chen',
  profilePicUrl: '',
  predictionHistory: [],
  reputationScore: 1250,
  leaderboardRank: 3,
}

const mockPredictions: Prediction[] = [
  {
    predictionId: '1',
    title: '"Sustainable" will trend on Twitter',
    description: 'Will the word "sustainable" appear in the top 10 trending topics on Twitter by end of day?',
    startTime: new Date(),
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    outcome: null,
    status: 'active',
    entryFee: 0.01,
    potentialPayout: 0.02,
    currentMarketSentiment: {
      positive: 65,
      negative: 25,
      neutral: 10,
    },
    creator: mockUser,
    totalWagered: 2.45,
    createdAt: new Date(),
  },
  {
    predictionId: '2',
    title: '"Crypto" mentions will spike',
    description: 'Will there be a 50% increase in "crypto" mentions on social media in the next hour?',
    startTime: new Date(),
    endTime: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour from now
    outcome: null,
    status: 'active',
    entryFee: 0.01,
    potentialPayout: 0.015,
    currentMarketSentiment: {
      positive: 40,
      negative: 45,
      neutral: 15,
    },
    creator: mockUser,
    totalWagered: 1.23,
    createdAt: new Date(),
  },
]

const mockLeaderboard: LeaderboardEntry[] = [
  {
    user: { ...mockUser, fName: 'Sarah Johnson', leaderboardRank: 1 },
    totalWagered: 15.67,
    totalWon: 12,
    winRate: 76,
    currentRank: 1,
  },
  {
    user: { ...mockUser, fName: 'Mike Davis', leaderboardRank: 2 },
    totalWagered: 12.34,
    totalWon: 9,
    winRate: 73,
    currentRank: 2,
  },
  {
    user: mockUser,
    totalWagered: 8.90,
    totalWon: 6,
    winRate: 67,
    currentRank: 3,
  },
]

export default function Home() {
  const [predictions, setPredictions] = useState<Prediction[]>(mockPredictions)
  const [userWagers, setUserWagers] = useState<Record<string, Wager>>({})
  const [currentView, setCurrentView] = useState<'feed' | 'profile' | 'leaderboard'>('feed')
  const [user] = useState<User>(mockUser)

  const handleWager = (predictionId: string, amount: number, choice: 'positive' | 'negative' | 'neutral') => {
    // In a real app, this would interact with a smart contract
    const wager: Wager = {
      wagerId: Math.random().toString(),
      predictionId,
      userId: user.userId,
      amount,
      userPrediction: choice,
      timestamp: new Date(),
    }

    setUserWagers(prev => ({
      ...prev,
      [predictionId]: wager,
    }))

    // Update prediction market sentiment
    setPredictions(prev => prev.map(p => {
      if (p.predictionId === predictionId) {
        const newSentiment = { ...p.currentMarketSentiment }
        newSentiment[choice] += 5 // Simulate market movement
        return { ...p, currentMarketSentiment: newSentiment }
      }
      return p
    }))
  }

  const handleShare = () => {
    // In a real app, this would integrate with Farcaster/X sharing
    console.log('Sharing profile...')
  }

  return (
    <AppShell>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">WordWagers</h1>
        <div className="flex gap-2">
          <Button
            variant={currentView === 'feed' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setCurrentView('feed')}
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Feed
          </Button>
          <Button
            variant={currentView === 'profile' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setCurrentView('profile')}
          >
            <UserIcon className="w-4 h-4 mr-2" />
            Profile
          </Button>
          <Button
            variant={currentView === 'leaderboard' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setCurrentView('leaderboard')}
          >
            <Trophy className="w-4 h-4 mr-2" />
            Leaderboard
          </Button>
        </div>
      </div>

      {/* Content */}
      {currentView === 'feed' && (
        <div className="space-y-4">
          <div className="text-center py-8">
            <h2 className="text-2xl font-semibold mb-2">Live Prediction Feed</h2>
            <p className="text-muted-foreground">
              Bet on the words that move the world
            </p>
          </div>

          {predictions.map((prediction) => (
            <PredictionListItem
              key={prediction.predictionId}
              prediction={prediction}
              userWager={userWagers[prediction.predictionId]}
              onWager={handleWager}
            />
          ))}
        </div>
      )}

      {currentView === 'profile' && (
        <div className="space-y-6">
          <UserProfileHeader user={user} onShare={handleShare} />

          <div>
            <h3 className="text-lg font-semibold mb-4">Your Recent Predictions</h3>
            <div className="space-y-3">
              {predictions
                .filter(p => userWagers[p.predictionId])
                .map((prediction) => (
                  <PredictionListItem
                    key={prediction.predictionId}
                    prediction={prediction}
                    userWager={userWagers[prediction.predictionId]}
                    onWager={handleWager}
                  />
                ))}
            </div>
          </div>
        </div>
      )}

      {currentView === 'leaderboard' && (
        <LeaderboardTable entries={mockLeaderboard} />
      )}
    </AppShell>
  )
}

