import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Handle different frame actions
    const { untrustedData } = body

    if (!untrustedData) {
      return NextResponse.json({ error: 'Invalid frame data' }, { status: 400 })
    }

    // For now, return the initial frame
    return getInitialFrame()
  } catch (error) {
    console.error('Frame error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  return getInitialFrame()
}

function getInitialFrame() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

  return new NextResponse(
    `<!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${baseUrl}/api/frame/image" />
        <meta property="fc:frame:button:1" content="View Predictions" />
        <meta property="fc:frame:button:2" content="My Profile" />
        <meta property="fc:frame:button:3" content="Leaderboard" />
        <meta property="fc:frame:post_url" content="${baseUrl}/api/frame" />
        <meta property="og:title" content="WordWagers" />
        <meta property="og:description" content="Bet on the words that move the world" />
        <meta property="og:image" content="${baseUrl}/api/frame/image" />
      </head>
      <body>
        <div style="display: none;">WordWagers Frame</div>
      </body>
    </html>`,
    {
      headers: {
        'Content-Type': 'text/html',
      },
    }
  )
}

