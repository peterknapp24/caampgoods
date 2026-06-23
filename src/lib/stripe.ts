import Stripe from "stripe";

// Server-side Stripe client. Lazily instantiated so the rest of the app builds
// and runs before Stripe keys are configured in .env.local — see
// .env.local.example. Never import this in a "use client" file; the secret key
// must stay on the server.
let cached: Stripe | null = null;

export function getStripe(): Stripe {
  if (cached) return cached;

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Add it to .env.local (see .env.local.example).",
    );
  }

  cached = new Stripe(secretKey, {
    apiVersion: "2026-04-22.dahlia",
    typescript: true,
  });
  return cached;
}

export const isStripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);
