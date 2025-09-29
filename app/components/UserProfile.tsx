'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Progress } from './ui/progress'
import { Trophy, TrendingUp, TrendingDown, DollarSign, Share2, Target } from 'lucide-react'
import { User } from '../types'
import { getUserProfile } from '../lib/api'

export function UserProfile() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUserProfile = async () => {
      // In a real app, this would get the current user's ID from authentication
      const result = await getUserProfile('current-user')
      if (result.success && result.data) {
        setUser(result.data)
      }
      setLoading(false)
    }

    fetchUserProfile()
  }, [])

  const handleShare = () => {
    // In a real app, this would integrate with Farcaster/X sharing
    alert('Sharing functionality would integrate with Farcaster/X APIs')
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">User Profile</h2>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">User Profile</h2>
          <p className="text-muted-foreground">Failed to load profile</p>
        </div>
      </div>
    )
  }

  const totalWagered = user.predictionHistory.reduce((sum, pred) => sum + pred.amount, 0)
  const totalWon = user.predictionHistory
    .filter(pred => pred.outcome === 'won')
    .reduce((sum, pred) => sum + pred.payout, 0)
  const winRate = user.predictionHistory.length > 0
    ? Math.round((user.predictionHistory.filter(pred => pred.outcome === 'won').length / user.predictionHistory.length) * 100)
    : 0

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.profilePicUrl} />
              <AvatarFallback className="text-lg">
                {user.fName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{user.fName}</h2>
              <p className="text-muted-foreground">Rank #{user.leaderboardRank}</p>
            </div>
            <Button onClick={handleShare} variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-primary">{user.reputationScore}</div>
              <div className="text-sm text-muted-foreground">Reputation Score</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-green-500">{winRate}%</div>
              <div className="text-sm text-muted-foreground">Win Rate</div>
            </div>
          </div>

          {/* Financial Stats */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <DollarSign className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
              <div className="text-lg font-semibold">{totalWagered.toFixed(3)}</div>
              <div className="text-xs text-muted-foreground">Total Wagered</div>
            </div>
            <div className="text-center">
              <TrendingUp className="h-5 w-5 mx-auto mb-1 text-green-500" />
              <div className="text-lg font-semibold text-green-500">{totalWon.toFixed(3)}</div>
              <div className="text-xs text-muted-foreground">Total Won</div>
            </div>
            <div className="text-center">
              <Target className="h-5 w-5 mx-auto mb-1 text-blue-500" />
              <div className="text-lg font-semibold text-blue-500">
                +{(totalWon - totalWagered).toFixed(3)}
              </div>
              <div className="text-xs text-muted-foreground">Net Profit</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prediction History */}
      <Card>
        <CardHeader>
          <CardTitle>Prediction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {user.predictionHistory.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No prediction history yet</p>
            ) : (
              user.predictionHistory.map((prediction) => (
                <div key={prediction.predictionId} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{prediction.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={prediction.outcome === 'won' ? 'default' : 'destructive'}>
                        {prediction.outcome}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Wagered: {prediction.amount} ETH
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-semibold ${
                      prediction.outcome === 'won' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {prediction.outcome === 'won' ? '+' : ''}{prediction.payout} ETH
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Achievement Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Prediction Master</span>
                <span>15/20 predictions</span>
              </div>
              <Progress value={75} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>High Roller</span>
                <span>0.035/0.1 ETH wagered</span>
              </div>
              <Progress value={35} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Consistent Winner</span>
                <span>2/5 winning streaks</span>
              </div>
              <Progress value={40} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
