// Cloudflare Turnstile, the captcha on the enquiry form. The browser gets a
// one-time token from the widget and the server checks it with Cloudflare here.

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN = 2048;

/** Must match the action the widget is drawn with (src/components/HumanCheck.tsx). */
export const ENQUIRY_ACTION = "enquiry";

/** Addresses the form is served from. TURNSTILE_HOSTNAMES replaces the list. */
const HOSTNAMES = "iglooads.in,www.iglooads.in,iglooadswebs.vercel.app";

type Env = { TURNSTILE_SECRET?: string; TURNSTILE_HOSTNAMES?: string };

/** Any doubt (bad token, no secret, Cloudflare not answering) counts as not human. */
export async function isHuman(token: unknown, env: Env): Promise<boolean> {
  if (!env.TURNSTILE_SECRET) return false;
  if (typeof token !== "string" || !token || token.length > MAX_TOKEN) return false;
  const hostnames = (env.TURNSTILE_HOSTNAMES || HOSTNAMES).split(",").map((h) => h.trim());
  try {
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return false;
    const r = (await res.json()) as { success?: boolean; action?: string; hostname?: string };
    return r.success === true && r.action === ENQUIRY_ACTION && hostnames.includes(r.hostname ?? "");
  } catch {
    return false;
  }
}
