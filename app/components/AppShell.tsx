'use client'

import { ReactNode } from 'react'
import { WalletConnect } from './WalletConnect'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-xl mx-auto px-4">
        {/* Header with wallet connect */}
        <div className="py-4 flex justify-end">
          <WalletConnect />
        </div>
        {children}
      </div>
    </div>
  )
}
