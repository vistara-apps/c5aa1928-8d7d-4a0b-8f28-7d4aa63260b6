'use client'

import { useWallet } from './WalletProvider'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Wallet, Power } from 'lucide-react'

export function WalletConnect() {
  const { isConnected, address, connect, disconnect } = useWallet()

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="flex items-center gap-1">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          Base Network
        </Badge>
        <Badge variant="secondary">
          {formatAddress(address)}
        </Badge>
        <Button onClick={disconnect} variant="outline" size="sm">
          <Power className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <Button onClick={connect} className="flex items-center gap-2">
      <Wallet className="h-4 w-4" />
      Connect Wallet
    </Button>
  )
}

