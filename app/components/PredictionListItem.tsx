'use client'

import { Prediction, Wager } from '@/lib/types'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { formatCurrency, formatTimeRemaining, cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus, Clock, DollarSign } from 'lucide-react'

interface PredictionListItemProps {
  prediction: Prediction
  userWager?: Wager
  onWager: (predictionId: string, amount: number, choice: 'positive' | 'negative' | 'neutral') => void
  className?: string
}

export function PredictionListItem({
  prediction,
  userWager,
  onWager,
  className
}: PredictionListItemProps) {
  const timeRemaining = formatTimeRemaining(prediction.endTime)
  const isEnded = prediction.status !== 'active'

  const getSentimentIcon = (sentiment: 'positive' | 'negative' | 'neutral') => {
    switch (sentiment) {
      case 'positive':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'negative':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      case 'neutral':
        return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const getSentimentColor = (sentiment: 'positive' | 'negative' | 'neutral') => {
    switch (sentiment) {
      case 'positive':
        return 'text-green-600'
      case 'negative':
        return 'text-red-600'
      case 'neutral':
        return 'text-gray-600'
    }
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-lg leading-tight">
                {prediction.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {prediction.description}
              </p>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground ml-2">
              <Clock className="w-4 h-4" />
              <span>{timeRemaining}</span>
            </div>
          </div>

          {/* Market Sentiment */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {getSentimentIcon('positive')}
                <span className="text-sm font-medium">
                  {prediction.currentMarketSentiment.positive}%
                </span>
              </div>
              <div className="flex items-center gap-1">
                {getSentimentIcon('negative')}
                <span className="text-sm font-medium">
                  {prediction.currentMarketSentiment.negative}%
                </span>
              </div>
              <div className="flex items-center gap-1">
                {getSentimentIcon('neutral')}
                <span className="text-sm font-medium">
                  {prediction.currentMarketSentiment.neutral}%
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <DollarSign className="w-4 h-4" />
              <span>{formatCurrency(prediction.totalWagered)}</span>
            </div>
          </div>

          {/* User's Wager */}
          {userWager && (
            <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
              <span className="text-sm font-medium">Your bet:</span>
              <div className="flex items-center gap-1">
                {getSentimentIcon(userWager.userPrediction)}
                <span className={cn("text-sm font-medium", getSentimentColor(userWager.userPrediction))}>
                  {formatCurrency(userWager.amount)}
                </span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {!isEnded && !userWager && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onWager(prediction.predictionId, 0.01, 'positive')}
                className="flex-1"
              >
                <TrendingUp className="w-4 h-4 mr-1" />
                High
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onWager(prediction.predictionId, 0.01, 'negative')}
                className="flex-1"
              >
                <TrendingDown className="w-4 h-4 mr-1" />
                Low
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onWager(prediction.predictionId, 0.01, 'neutral')}
                className="flex-1"
              >
                <Minus className="w-4 h-4 mr-1" />
                Hold
              </Button>
            </div>
          )}

          {/* Resolved Status */}
          {isEnded && prediction.outcome && (
            <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
              <span className="text-sm font-medium">Result:</span>
              <div className="flex items-center gap-1">
                {getSentimentIcon(prediction.outcome)}
                <span className={cn("text-sm font-medium", getSentimentColor(prediction.outcome))}>
                  {prediction.outcome.charAt(0).toUpperCase() + prediction.outcome.slice(1)}
                </span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
