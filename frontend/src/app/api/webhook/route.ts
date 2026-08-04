import { Webhook } from "svix";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.text();
  const headerPayload = await headers();
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: "Missing svix headers" }, { status: 400 });
  }

  const whSecret = process.env.CLERK_WEBHOOK_SECRET;
  if (!whSecret) {
    return NextResponse.json({ error: "Missing webhook secret" }, { status: 500 });
  }

  const wh = new Webhook(whSecret);
  let evt: { type: string; data: Record<string, unknown> };

  try {
    evt = wh.verify(body, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as { type: string; data: Record<string, unknown> };
  } catch (err) {
    console.error("Webhook verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const eventType = evt.type;

  if (eventType === "user.created") {
    const { id, email_addresses, first_name, last_name } = evt.data as {
      id: string;
      email_addresses?: { email_address: string }[];
      first_name?: string;
      last_name?: string;
    };

    const email = email_addresses?.[0]?.email_address || "";
    const name = [first_name, last_name].filter(Boolean).join(" ") || "User";

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

    try {
      await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clerkId: id,
          name,
          email,
          role: "both",
          skills: [],
          interests: [],
        }),
      });
    } catch (err) {
      console.error("Failed to create user in backend:", err);
    }
  }

  return NextResponse.json({ received: true });
}
