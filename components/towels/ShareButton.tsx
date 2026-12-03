"use client";

import { useState } from "react";
import { ShareIcon } from "@/components/Icons";

/**
 * "Share this towel" (approved 2026-12-02). On phones it opens the system
 * share sheet, so staff can send the towel straight to a buyer on WhatsApp.
 * Where sharing is not available (most desktops) it copies the link; if that
 * fails too, it opens WhatsApp with the link ready to send.
 */
export default function ShareButton({
  path,
  title,
  text,
  t,
}: {
  path: string;
  title: string;
  text: string;
  t: { share: string; copied: string };
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = new URL(path, window.location.origin).href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
      return;
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
    }
  }

  return (
    <div className="mt-3.5 flex items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 border-0 bg-transparent px-0 text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-gold"
      >
        <ShareIcon size={18} />
        {t.share}
      </button>
      <span role="status" className="text-sm text-gold">
        {copied ? t.copied : ""}
      </span>
    </div>
  );
}
