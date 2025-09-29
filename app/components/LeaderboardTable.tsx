'use client'

import { LeaderboardEntry } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { formatCurrency, calculateWinRate } from '@/lib/utils'
import { Trophy, Medal, Award } from 'lucide-react'

interface LeaderboardTableProps {
  entries: LeaderboardEntry[]
  className?: string
}

export function LeaderboardTable({ entries, className }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {entries.map((entry) => (
            <div
              key={entry.user.userId}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                {getRankIcon(entry.currentRank)}
                <div>
                  <div className="font-medium">{entry.user.fName}</div>
                  <div className="text-sm text-muted-foreground">
                    {entry.totalWagered > 0 ? `${calculateWinRate(entry.totalWon, entry.totalWagered)}% win rate` : 'No wagers yet'}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">
                  {formatCurrency(entry.totalWagered)}
                </div>
                <div className="text-sm text-muted-foreground">
                  wagered
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

