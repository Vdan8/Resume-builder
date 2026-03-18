import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { createClient } from '@supabase/supabase-js'

// Use service role for webhook handler (bypasses RLS)
function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

function verifySignature(payload: string, signature: string, secret: string): boolean {
  const hmac = crypto.createHmac('sha256', secret)
  hmac.update(payload)
  const expected = hmac.digest('hex')
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
}

export async function POST(req: Request) {
  try {
    const body = await req.text()
    const signature = req.headers.get('x-signature') || ''
    const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET || ''

    if (!verifySignature(body, signature, secret)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    const event = JSON.parse(body)
    const eventName = event.meta?.event_name
    const customData = event.meta?.custom_data
    const userId = customData?.user_id

    if (!userId) {
      return NextResponse.json({ error: 'No user ID in webhook' }, { status: 400 })
    }

    const supabase = createServiceClient()

    switch (eventName) {
      case 'subscription_created':
      case 'order_created': {
        const subscriptionId = event.data?.id
        const customerId = event.data?.attributes?.customer_id

        await supabase
          .from('profiles')
          .update({
            plan: 'pro',
            lemon_squeezy_customer_id: String(customerId),
            lemon_squeezy_subscription_id: String(subscriptionId),
          })
          .eq('id', userId)
        break
      }

      case 'subscription_cancelled':
      case 'subscription_expired': {
        await supabase
          .from('profiles')
          .update({ plan: 'free' })
          .eq('id', userId)
        break
      }

      default:
        // Ignore unknown events
        break
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}
