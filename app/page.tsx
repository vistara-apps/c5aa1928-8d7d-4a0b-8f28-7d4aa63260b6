'use client'

import { useState } from 'react'
import { LivePredictionFeed } from './components/LivePredictionFeed'
import { UserProfile } from './components/UserProfile'
import { Leaderboard } from './components/Leaderboard'
import { CreatePrediction } from './components/CreatePrediction'
import { AppShell } from './components/AppShell'
import { Navigation } from './components/Navigation'

export default function Home() {
  const [currentView, setCurrentView] = useState<'feed' | 'profile' | 'leaderboard' | 'create'>('feed')

  const renderCurrentView = () => {
    switch (currentView) {
      case 'feed':
        return <LivePredictionFeed />
      case 'create':
        return <CreatePrediction />
      case 'leaderboard':
        return <Leaderboard />
      case 'profile':
        return <UserProfile />
      default:
        return <LivePredictionFeed />
    }
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-background pb-20">
        <div className="py-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">WordWagers</h1>
            <p className="text-lg text-muted-foreground">Bet on the words that move the world</p>
          </div>

          {renderCurrentView()}
        </div>
      </div>

      <Navigation currentView={currentView} onViewChange={setCurrentView} />
    </AppShell>
  )
}
