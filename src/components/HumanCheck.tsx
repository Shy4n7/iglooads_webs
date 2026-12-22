"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { ENQUIRY_ACTION } from "@/lib/turnstile";

type Turnstile = {
  render(
    el: HTMLElement,
    options: { sitekey: string; action: string; theme: "dark"; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void },
  ): string;
  remove(id: string): void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

/**
 * Cloudflare Turnstile. It usually passes by itself and sometimes asks for one
 * tap. The token only means something once /api/human-check has verified it.
 * A token works once: give this a new key to start a fresh check.
 */
export default function HumanCheck({ siteKey, onToken }: { siteKey: string; onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);

  const draw = () => {
    if (!box.current || id.current !== null || !window.turnstile) return;
    id.current = window.turnstile.render(box.current, {
      sitekey: siteKey,
      action: ENQUIRY_ACTION,
      theme: "dark",
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
    });
  };

  useEffect(
    () => () => {
      if (id.current !== null) window.turnstile?.remove(id.current);
      id.current = null;
    },
    [],
  );

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={draw} />
      <div ref={box} className="min-h-[65px]" />
    </>
  );
}
