import Stripe from 'stripe'
import { readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  if (!config.stripeSecretKey) {
    throw createError({ statusCode: 500, statusMessage: 'Stripe key missing' })
  }
  const stripe = new Stripe(config.stripeSecretKey, { apiVersion: '2024-06-20' as any })

  const body = await readBody<{ items: { name: string; price: number; qty: number }[] }>(event)
  if (!body?.items?.length) {
    throw createError({ statusCode: 400, statusMessage: 'No items' })
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: body.items.map((i) => ({
      price_data: {
        currency: 'usd',
        product_data: { name: i.name },
        unit_amount: Math.round(i.price * 100),
      },
      quantity: i.qty,
      adjustable_quantity: { enabled: true, minimum: 1 },
    })),
    success_url: `${config.public.baseUrl}/success`,
    cancel_url: `${config.public.baseUrl}/cancel`,
  })

  return { id: session.id, url: session.url }
})