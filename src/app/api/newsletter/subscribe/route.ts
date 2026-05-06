import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let body: { name?: unknown; email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Name and a valid email are required." },
      { status: 400 },
    );
  }

  const klaviyoApiKey = process.env.KLAVIYO_API_KEY;
  const klaviyoListId = process.env.KLAVIYO_LIST_ID;

  if (!klaviyoApiKey || !klaviyoListId) {
    console.log("[newsletter] (Klaviyo not configured) subscribed:", { name, email });
    return NextResponse.json({ ok: true, queued: true });
  }

  // Klaviyo "Subscribe profiles" endpoint:
  // https://developers.klaviyo.com/en/reference/subscribe_profiles
  const res = await fetch(
    "https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/",
    {
      method: "POST",
      headers: {
        Authorization: `Klaviyo-API-Key ${klaviyoApiKey}`,
        "Content-Type": "application/json",
        revision: "2024-10-15",
      },
      body: JSON.stringify({
        data: {
          type: "profile-subscription-bulk-create-job",
          attributes: {
            profiles: {
              data: [
                {
                  type: "profile",
                  attributes: {
                    email,
                    first_name: name,
                    subscriptions: {
                      email: { marketing: { consent: "SUBSCRIBED" } },
                    },
                  },
                },
              ],
            },
          },
          relationships: {
            list: { data: { type: "list", id: klaviyoListId } },
          },
        },
      }),
    },
  );

  if (!res.ok) {
    const text = await res.text();
    console.error("[newsletter] klaviyo error", res.status, text);
    return NextResponse.json(
      { ok: false, error: "Subscription failed." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
