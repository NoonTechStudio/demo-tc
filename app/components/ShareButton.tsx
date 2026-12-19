"use client";

import { useState } from "react";
import { Check, Share } from "./Icons";

export default function ShareButton({ title, className = "" }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${title} · Trekkers Clan`, url });
        return;
      } catch {
        /* user cancelled — fall through to copy */
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={share} className={className}>
      {copied ? <Check className="h-5 w-5" /> : <Share className="h-5 w-5" />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
