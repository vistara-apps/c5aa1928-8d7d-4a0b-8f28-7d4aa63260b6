'use client'

import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Home, TrendingUp, User, Trophy, Plus } from 'lucide-react'

interface NavigationProps {
  currentView: 'feed' | 'profile' | 'leaderboard' | 'create'
  onViewChange: (view: 'feed' | 'profile' | 'leaderboard' | 'create') => void
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navItems = [
    { id: 'feed' as const, label: 'Feed', icon: Home },
    { id: 'create' as const, label: 'Create', icon: Plus },
    { id: 'leaderboard' as const, label: 'Leaderboard', icon: Trophy },
    { id: 'profile' as const, label: 'Profile', icon: User }
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex justify-around py-3">
          {navItems.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant={currentView === id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange(id)}
              className="flex flex-col items-center gap-1 h-auto py-2 px-3"
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs">{label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}

