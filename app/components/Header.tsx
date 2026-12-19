"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappLink } from "../lib/data";
import { Close, Menu, WhatsApp } from "./Icons";

const NAV = [
  { label: "Destinations", href: "/#destinations" },
  { label: "Treks", href: "/#himalayan" },
  { label: "Categories", href: "/#categories" },
  { label: "Why us", href: "/#why-us" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-ink/90 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="Trekkers Clan logo"
            width={52}
            height={52}
            className={`rounded-full bg-white transition-all duration-500 ${solid ? "h-11 w-11" : "h-13 w-13"}`}
            preload
          />
          <span className="leading-tight text-white">
            <span className="block font-display text-lg font-bold tracking-tight">Trekkers Clan</span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-sun">
              United by mountains
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Hi Trekkers Clan! I'd like to plan a trip.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-sunset px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-ember/30 transition hover:brightness-110 sm:inline-flex"
          >
            <WhatsApp className="h-4 w-4" />
            Plan my trip
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2.5 text-white hover:bg-white/10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3.5 font-display text-xl font-semibold text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hi Trekkers Clan! I'd like to plan a trip.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-sunset px-5 py-3.5 font-bold text-white"
          >
            <WhatsApp className="h-5 w-5" /> Plan my trip on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
