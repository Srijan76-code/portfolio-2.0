import { Redis } from '@upstash/redis'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// Initialize Redis with Vercel KV environment variables or standard Upstash variables
const redis = new Redis({
  url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '',
})

export async function POST() {
  try {
    const cookieStore = await cookies()
    const hasViewed = cookieStore.get('portfolio_viewed')

    if (hasViewed) {
      // Return current count without incrementing
      const views = await redis.get<number>('portfolio:views') || 1500
      return NextResponse.json({ views })
    }

    // Increment count atomically
    const newViews = await redis.incr('portfolio:views')
    
    // Seed logic: if it's the very first visit (1), jump it to 1500 to match previous simulated base
    let finalViews = newViews
    if (newViews === 1) {
      finalViews = await redis.incrby('portfolio:views', 1499) // 1 + 1499 = 1500
    }

    const response = NextResponse.json({ views: finalViews })
    
    // Set cookie to deduplicate visits from this browser for the next 24 hours
    response.cookies.set('portfolio_viewed', 'true', {
      maxAge: 60 * 60 * 24, // 24 hours
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Error fetching/incrementing view count:', error)
    // Fail gracefully so the frontend still works
    return NextResponse.json({ views: 1500 }, { status: 200 })
  }
}
