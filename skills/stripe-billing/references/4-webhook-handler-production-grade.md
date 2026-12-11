## Receive Stripe webhooks with a durable inbox

Verify the signature over the raw body and persist the event before acknowledging receipt. The inbox gives a worker a durable item to retry after an interruption. This example handles snapshot events for one Stripe account and one environment. Configure the endpoint to receive only events required by the integration.

```prisma
model StripeWebhookInbox {
  eventId     String    @id
  type        String
  payload     Json
  receivedAt  DateTime  @default(now())
  processedAt DateTime?
  @@index([processedAt, receivedAt])
}
```

```typescript
// app/api/webhooks/stripe/route.ts
import { Prisma } from '@prisma/client';
import type Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature');
  if (!signature) return new Response('Missing signature', { status: 400 });

  const raw = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return new Response('Invalid signature', { status: 400 });
  }

  await db.stripeWebhookInbox.createMany({
    data: [{ eventId: event.id, type: event.type, payload: JSON.parse(raw) as Prisma.InputJsonValue }],
    skipDuplicates: true, // PostgreSQL uses the event primary key for deduplication
  });
  return new Response(null, { status: 200 });
}
```

Run a worker against entries with an empty processedAt. Lock the entry, update local billing state, enqueue any email or provisioning work, and set processedAt in the same database transaction. A rollback leaves the entry available to retry. Give external side effects a stable idempotency key and retry them from the outbox. Restrict access to stored webhook payloads and delete them according to the billing retention policy.

Stripe can deliver events out of order. When applying subscription changes, serialize updates for that subscription and retrieve its current state from Stripe. Handle cancellation by subscription ID so an older cancellation cannot revoke a replacement subscription. Use a configured price-to-plan mapping and the application’s entitlement policy before granting access. For invoices, identify the invoice by its Stripe ID. For one-time Checkout purchases, confirm payment status and deduplicate fulfillment by Checkout Session ID, including delayed payment success events.

[Stripe webhook handling](https://docs.stripe.com/webhooks) · [Checkout fulfillment](https://docs.stripe.com/checkout/fulfillment)
