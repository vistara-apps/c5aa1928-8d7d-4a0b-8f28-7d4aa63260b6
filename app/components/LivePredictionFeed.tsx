'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'
import { TrendingUp, TrendingDown, Clock, DollarSign } from 'lucide-react'
import { Prediction } from '../types'
import { getActivePredictions, submitWager } from '../lib/api'
import { useWallet } from './WalletProvider'

export function LivePredictionFeed() {
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [loading, setLoading] = useState(true)
  const { isConnected } = useWallet()

  useEffect(() => {
    const fetchPredictions = async () => {
      const result = await getActivePredictions()
      if (result.success && result.data) {
        setPredictions(result.data)
      }
      setLoading(false)
    }

    fetchPredictions()
  }, [])

  const handleWager = async (predictionId: string, direction: 'positive' | 'negative') => {
    if (!isConnected) {
      alert('Please connect your wallet first!')
      return
    }

    const prediction = predictions.find(p => p.predictionId === predictionId)
    if (!prediction) return

    const result = await submitWager(predictionId, prediction.entryFee, direction)
    if (result.success) {
      alert(`Wager submitted! Transaction hash: ${result.data}`)
      // Refresh predictions to show updated data
      const updatedResult = await getActivePredictions()
      if (updatedResult.success && updatedResult.data) {
        setPredictions(updatedResult.data)
      }
    } else {
      alert(`Failed to submit wager: ${result.error}`)
    }
  }

  const getTimeLeft = (endTime: Date) => {
    const now = new Date()
    const diff = endTime.getTime() - now.getTime()

    if (diff <= 0) return 'Ended'

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    if (days > 0) return `${days} day${days > 1 ? 's' : ''}`
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''}`
    return `${minutes} min${minutes > 1 ? 's' : ''}`
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Live Prediction Feed</h2>
          <p className="text-muted-foreground">Loading predictions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Live Prediction Feed</h2>
        <p className="text-muted-foreground">Real-time predictions on trending words and language usage</p>
      </div>

      <div className="space-y-4">
        {predictions.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-muted-foreground">No active predictions available</p>
            </CardContent>
          </Card>
        ) : (
          predictions.map((prediction) => (
            <Card key={prediction.predictionId} className="w-full">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{prediction.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-3">{prediction.description}</p>
                  </div>
                  <Badge variant={prediction.status === 'active' ? 'default' : 'secondary'}>
                    {prediction.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {/* Sentiment Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Market Sentiment</span>
                      <span>{prediction.currentMarketSentiment}% Positive</span>
                    </div>
                    <Progress value={prediction.currentMarketSentiment} className="h-2" />
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">{prediction.totalWagers}</div>
                      <div className="text-xs text-muted-foreground">Total Wagers</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-500">{prediction.positiveWagers}</div>
                      <div className="text-xs text-muted-foreground">Going Up</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-500">{prediction.negativeWagers}</div>
                      <div className="text-xs text-muted-foreground">Going Down</div>
                    </div>
                  </div>

                  {/* Time and Fee Info */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{getTimeLeft(prediction.endTime)} left</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      <span>{prediction.entryFee} ETH entry</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleWager(prediction.predictionId, 'positive')}
                      className="flex-1 bg-green-500 hover:bg-green-600"
                      disabled={!isConnected}
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Bet Up ({prediction.potentialPayout} ETH)
                    </Button>
                    <Button
                      onClick={() => handleWager(prediction.predictionId, 'negative')}
                      variant="destructive"
                      className="flex-1"
                      disabled={!isConnected}
                    >
                      <TrendingDown className="h-4 w-4 mr-2" />
                      Bet Down ({prediction.potentialPayout} ETH)
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
