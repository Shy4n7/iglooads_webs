import { isHuman } from "@/lib/turnstile";

// Named .api.ts so the static export, which has no server, leaves it out (next.config.ts).
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { token?: unknown } | null;
  const ok = await isHuman(body?.token, {
    TURNSTILE_SECRET: process.env.TURNSTILE_SECRET,
    TURNSTILE_HOSTNAMES: process.env.TURNSTILE_HOSTNAMES,
  });
  return Response.json({ ok }, { status: ok ? 200 : 403 });
}
