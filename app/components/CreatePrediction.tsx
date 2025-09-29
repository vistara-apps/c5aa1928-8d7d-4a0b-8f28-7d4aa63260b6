'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Textarea } from './ui/textarea'
import { Plus, Clock, DollarSign, Target } from 'lucide-react'
import { CreatePredictionForm } from '../types'
import { createPrediction } from '../lib/api'

// Create a simple textarea component
function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`}
      {...props}
    />
  )
}

export function CreatePrediction() {
  const [formData, setFormData] = useState<CreatePredictionForm>({
    title: '',
    description: '',
    keywords: '',
    timeframe: '7', // days
    entryFee: '0.01',
    expectedOutcome: 'trend'
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await createPrediction(formData)
      if (result.success) {
        alert(`Prediction created successfully! ID: ${result.data}`)
        // Reset form
        setFormData({
          title: '',
          description: '',
          keywords: '',
          timeframe: '7',
          entryFee: '0.01',
          expectedOutcome: 'trend'
        })
      } else {
        alert(`Failed to create prediction: ${result.error}`)
      }
    } catch (error) {
      alert('Failed to create prediction')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Create New Prediction</h2>
        <p className="text-muted-foreground">Set up a new word prediction market</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Prediction Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Prediction Title *
              </label>
              <Input
                placeholder="e.g., Will 'sustainability' trend this week?"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description *
              </label>
              <Textarea
                placeholder="Describe what you're predicting and the criteria for success..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                required
              />
            </div>

            {/* Keywords */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Keywords to Track
              </label>
              <Input
                placeholder="e.g., sustainability, eco, green"
                value={formData.keywords}
                onChange={(e) => handleInputChange('keywords', e.target.value)}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Separate multiple keywords with commas
              </p>
            </div>

            {/* Expected Outcome */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Expected Outcome
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'trend', label: 'Will Trend', icon: Target },
                  { value: 'flagged', label: 'Will Be Flagged', icon: Target },
                  { value: 'usage', label: 'Usage Increase', icon: Target },
                  { value: 'controversy', label: 'High Controversy', icon: Target }
                ].map(({ value, label, icon: Icon }) => (
                  <Button
                    key={value}
                    type="button"
                    variant={formData.expectedOutcome === value ? 'default' : 'outline'}
                    onClick={() => handleInputChange('expectedOutcome', value)}
                    className="justify-start"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Timeframe and Fee */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <Clock className="h-4 w-4 inline mr-1" />
                  Timeframe (days)
                </label>
                <Input
                  type="number"
                  min="1"
                  max="30"
                  value={formData.timeframe}
                  onChange={(e) => handleInputChange('timeframe', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  <DollarSign className="h-4 w-4 inline mr-1" />
                  Entry Fee (ETH)
                </label>
                <Input
                  type="number"
                  step="0.001"
                  min="0.001"
                  value={formData.entryFee}
                  onChange={(e) => handleInputChange('entryFee', e.target.value)}
                />
              </div>
            </div>

            {/* Preview */}
            {formData.title && (
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Preview</h4>
                <div className="space-y-2">
                  <p className="font-medium">{formData.title}</p>
                  <p className="text-sm text-muted-foreground">{formData.description}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline">{formData.timeframe} days</Badge>
                    <Badge variant="outline">{formData.entryFee} ETH entry</Badge>
                    <Badge variant="secondary">{formData.expectedOutcome}</Badge>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Creating...' : 'Create Prediction Market'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Creation Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p>Predictions should be clear and measurable with specific success criteria.</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p>Entry fees should be reasonable (0.001 - 0.1 ETH) to encourage participation.</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p>Timeframes should allow sufficient time for trends to develop (1-30 days).</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p>All predictions are subject to community moderation and may be removed if inappropriate.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
