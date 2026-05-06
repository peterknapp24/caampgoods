export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Empty by default so the rest of the app builds before Sanity is set up.
// Sanity calls will fail at runtime until NEXT_PUBLIC_SANITY_PROJECT_ID is set
// in .env.local — see .env.local.example.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const isSanityConfigured = projectId.length > 0;
