'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react'
import { LeaderboardEntry } from '../types'
import { getLeaderboard } from '../lib/api'

export function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const result = await getLeaderboard()
      if (result.success && result.data) {
        setLeaderboard(result.data)
      }
      setLoading(false)
    }

    fetchLeaderboard()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Leaderboard</h2>
          <p className="text-muted-foreground">Loading leaderboard...</p>
        </div>
      </div>
    )
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Leaderboard</h2>
        <p className="text-muted-foreground">Top performers in WordWagers</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Top Predictors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {leaderboard.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No leaderboard data available</p>
            ) : (
              leaderboard.map((user, index) => (
              <div
                key={user.userId}
                className={`flex items-center gap-4 p-4 rounded-lg border ${
                  index < 3 ? 'bg-muted/50' : ''
                }`}
              >
                {/* Rank */}
                <div className="flex items-center justify-center w-8">
                  {getRankIcon(user.rank)}
                </div>

                {/* Avatar */}
                <Avatar>
                  <AvatarImage src={user.profilePicUrl} />
                  <AvatarFallback>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                {/* User Info */}
                <div className="flex-1">
                  <h4 className="font-semibold">{user.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {user.reputationScore} rep
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {user.predictionsCount} predictions
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">
                    {user.totalWon} ETH
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {user.winRate}% win rate
                  </div>
                </div>
              </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Highlights */}
      <Card>
        <CardHeader>
          <CardTitle>This Week's Highlights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <div>
                <h4 className="font-medium">Biggest Winner</h4>
                <p className="text-sm text-muted-foreground">Sarah Johnson - +0.089 ETH</p>
              </div>
              <Trophy className="h-6 w-6 text-green-500" />
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <div>
                <h4 className="font-medium">Most Active</h4>
                <p className="text-sm text-muted-foreground">Emma Davis - 12 predictions</p>
              </div>
              <TrendingUp className="h-6 w-6 text-blue-500" />
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
              <div>
                <h4 className="font-medium">Perfect Week</h4>
                <p className="text-sm text-muted-foreground">Mike Chen - 100% win rate</p>
              </div>
              <Award className="h-6 w-6 text-purple-500" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
