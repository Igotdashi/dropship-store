import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  }

  try {
    const { stripe } = await import('@/lib/stripe');
    const body = await request.text();
    const signature = request.headers.get('stripe-signature')!;

    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as { metadata?: { userId?: string } };
      const userId = session.metadata?.userId;

      if (userId) {
        // Update user to premium
        try {
          const { getServiceClient } = await import('@/lib/supabase');
          const supabaseAdmin = getServiceClient();
          await supabaseAdmin
            .from('users')
            .update({ is_premium: true })
            .eq('id', userId);
        } catch (dbError) {
          console.error('Database update error:', dbError);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 400 });
  }
}
