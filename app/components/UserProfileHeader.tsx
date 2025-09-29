'use client'

import { User } from '@/lib/types'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { formatCurrency, calculateWinRate } from '@/lib/utils'
import { Trophy, TrendingUp, Share2, User as UserIcon } from 'lucide-react'

interface UserProfileHeaderProps {
  user: User
  onShare: () => void
  className?: string
}

export function UserProfileHeader({ user, onShare, className }: UserProfileHeaderProps) {
  const totalPredictions = user.predictionHistory.length
  const wonPredictions = user.predictionHistory.filter(p => p.outcome !== null).length
  const winRate = calculateWinRate(wonPredictions, totalPredictions)

  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          {/* Profile Picture */}
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            {user.profilePicUrl ? (
              <img
                src={user.profilePicUrl}
                alt={user.fName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <UserIcon className="w-8 h-8 text-primary" />
            )}
          </div>

          {/* User Info */}
          <div className="flex-1">
            <h2 className="text-xl font-bold">{user.fName}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Trophy className="w-4 h-4" />
              <span>Rank #{user.leaderboardRank}</span>
            </div>
          </div>

          {/* Share Button */}
          <Button variant="outline" size="sm" onClick={onShare}>
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {totalPredictions}
            </div>
            <div className="text-sm text-muted-foreground">
              Predictions
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {winRate}%
            </div>
            <div className="text-sm text-muted-foreground">
              Win Rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">
              {user.reputationScore}
            </div>
            <div className="text-sm text-muted-foreground">
              Reputation
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

