import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // For now, return a simple SVG image
  // In production, you'd generate a proper image with prediction data
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f8fafc;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e2e8f0;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <text x="600" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="#1e293b">
        WordWagers
      </text>
      <text x="600" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#64748b">
        Bet on the words that move the world
      </text>
      <text x="600" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#475569">
        🌟 Live Prediction Markets
      </text>
      <text x="600" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#475569">
        💰 Micro-transactions
      </text>
      <text x="600" y="410" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#475569">
        🏆 Competitive Leaderboards
      </text>
      <text x="600" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#64748b">
        Built on Base • Powered by Farcaster
      </text>
    </svg>
  `

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300',
    },
  })
}

