'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { WagmiConfig, createConfig, mainnet } from 'wagmi'
import { createPublicClient, http } from 'viem'
import { base } from 'viem/chains'
import { CoinbaseWalletConnector } from 'wagmi/connectors/coinbaseWallet'
import { InjectedConnector } from 'wagmi/connectors/injected'
import { MetaMaskConnector } from 'wagmi/connectors/metaMask'

const config = createConfig({
  autoConnect: true,
  publicClient: createPublicClient({
    chain: base,
    transport: http()
  }),
  connectors: [
    new CoinbaseWalletConnector({
      chains: [base],
      options: {
        appName: 'WordWagers',
      },
    }),
    new InjectedConnector({
      chains: [base],
      options: {
        name: 'Injected',
        shimDisconnect: true,
      },
    }),
    new MetaMaskConnector({
      chains: [base],
    }),
  ],
})

interface WalletContextType {
  isConnected: boolean
  address: string | undefined
  connect: () => Promise<void>
  disconnect: () => Promise<void>
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string | undefined>()

  useEffect(() => {
    // Check if already connected
    const checkConnection = async () => {
      try {
        // This would be replaced with actual wagmi hooks in a real implementation
        const accounts = await window.ethereum?.request({ method: 'eth_accounts' })
        if (accounts && accounts.length > 0) {
          setAddress(accounts[0])
          setIsConnected(true)
        }
      } catch (error) {
        console.log('Not connected to wallet')
      }
    }

    checkConnection()
  }, [])

  const connect = async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        setAddress(accounts[0])
        setIsConnected(true)
      } else {
        alert('Please install a Web3 wallet like MetaMask or Coinbase Wallet')
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  }

  const disconnect = async () => {
    setIsConnected(false)
    setAddress(undefined)
  }

  return (
    <WagmiConfig config={config}>
      <WalletContext.Provider value={{ isConnected, address, connect, disconnect }}>
        {children}
      </WalletContext.Provider>
    </WagmiConfig>
  )
}

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

