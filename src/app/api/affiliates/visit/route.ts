import { NextResponse } from "next/server";

import { trackAffiliateVisit } from "@/lib/affiliates";
import { checkRateLimit, requesterKey } from "@/lib/cms/rate-limit";

export async function POST(request: Request) {
  const limit = checkRateLimit(requesterKey(request.headers, "affiliate-visit"), 30, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: { code?: unknown } = {};
  try {
    body = (await request.json()) as { code?: unknown };
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const tracked = await trackAffiliateVisit(body.code);
  return NextResponse.json({ ok: tracked });
}
