import Image from "next/image";
import Link from "next/link";
import { CONTACT, PACKAGES, whatsappLink } from "../lib/data";
import { ArrowRight, Facebook, Instagram, Mail, Phone, WhatsApp, YouTube } from "./Icons";

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink text-white">
      <div className="topo absolute inset-0 opacity-80" aria-hidden />

      {/* CTA band */}
      <div className="relative mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-sunset px-8 py-12 sm:px-14 sm:py-16">
          <svg
            viewBox="0 0 1200 200"
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full text-ink/15"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d="M0 200 L160 90 L260 150 L420 30 L560 140 L700 70 L860 160 L1000 60 L1200 180 L1200 200 Z" fill="currentColor" />
          </svg>
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-ink/70">Your next summit awaits</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Ready to be united by mountains?
              </h2>
              <p className="mt-4 max-w-xl text-lg font-medium text-ink/80">
                Tell us where you dream of going. We&apos;ll craft the trek, tour or adventure around you.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <a
                href={whatsappLink("Hi Trekkers Clan! I'd like to plan a trip.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-white transition hover:bg-ink-soft"
              >
                <WhatsApp className="h-5 w-5 text-[#25D366]" /> Chat on WhatsApp
              </a>
              <a
                href={`tel:+${CONTACT.phoneIntl}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/80 px-7 py-3.5 font-bold text-ink transition hover:bg-ink hover:text-white"
              >
                <Phone className="h-5 w-5" /> +91 {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Trekkers Clan logo" width={64} height={64} className="rounded-full bg-white" />
            <div>
              <p className="font-display text-xl font-bold">Trekkers Clan</p>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sun">United by mountains</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Weekend treks in the Sahyadris, waterfall rappelling, Himalayan expeditions and international tours —
            led with care, safety and a whole lot of heart.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { href: CONTACT.instagram, label: "Instagram", Icon: Instagram },
              { href: CONTACT.facebook, label: "Facebook", Icon: Facebook },
              { href: CONTACT.youtube, label: "YouTube", Icon: YouTube },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-sun hover:bg-sun hover:text-ink"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/50">Featured</p>
          <ul className="mt-5 space-y-3">
            {PACKAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/packages/${p.slug}`} className="group inline-flex items-center gap-2 text-white/85 hover:text-sun">
                  {p.title}
                  <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/50">Explore</p>
          <ul className="mt-5 space-y-3 text-white/85">
            <li><Link href="/#destinations" className="hover:text-sun">International tours</Link></li>
            <li><Link href="/#himalayan" className="hover:text-sun">Himalayan treks</Link></li>
            <li><Link href="/#events" className="hover:text-sun">Weekend events</Link></li>
            <li><Link href="/#categories" className="hover:text-sun">Categories</Link></li>
            <li><Link href="/#reviews" className="hover:text-sun">Reviews</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/50">Get in touch</p>
          <ul className="mt-5 space-y-4 text-white/85">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-sun">
                <Mail className="h-5 w-5 text-sun" /> {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={`tel:+${CONTACT.phoneIntl}`} className="flex items-center gap-3 hover:text-sun">
                <Phone className="h-5 w-5 text-sun" /> +91 {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hi Trekkers Clan!")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-sun"
              >
                <WhatsApp className="h-5 w-5 text-sun" /> WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-white/50 sm:flex-row lg:px-8">
          <p>© Trekkers Clan. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white">About us</span>
            <span className="hover:text-white">Terms &amp; Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
