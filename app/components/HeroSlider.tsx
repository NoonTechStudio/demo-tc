"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HERO_SLIDES, formatPrice, whatsappLink } from "../lib/data";
import { ArrowRight, Shield, Users, Bowl } from "./Icons";

const INTERVAL = 6500;

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setActive((a) => (a + 1) % HERO_SLIDES.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active]);

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== active}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            sizes="100vw"
            preload={i === 0}
            loading={i === 0 ? "eager" : "lazy"}
            className={`object-cover ${i === active ? "kenburns" : ""}`}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/20 to-ink/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-28 pt-32 lg:px-8 lg:pb-32">
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-sun backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sun" /> Treks · Trips · Tours
            </p>
            <h1
              className="rise mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-tight text-white"
              style={{ animationDelay: "120ms" }}
            >
              Find your trail.
              <br />
              <span className="text-sunset">Find your clan.</span>
            </h1>
            <p
              className="rise mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              From Sahyadri sunrise treks and waterfall rappelling to Himalayan passes and the monasteries of Bhutan —
              adventures led with safety, soul and unlimited good food.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
              <Link
                href="#destinations"
                className="group inline-flex items-center gap-2 rounded-full bg-sunset px-7 py-4 font-bold text-white shadow-xl shadow-ember/30 transition hover:brightness-110"
              >
                Explore journeys
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/packages/bhutan"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-ink"
              >
                Bhutan itinerary
              </Link>
            </div>
          </div>

          {/* Current slide card */}
          <div className="hidden justify-end lg:flex">
            <div key={slide.title} className="rise w-full max-w-sm rounded-3xl border border-white/15 bg-white/10 p-6 text-white backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sun">{slide.eyebrow}</p>
              <p className="mt-2 font-display text-3xl font-bold">{slide.title}</p>
              <div className="mt-4 flex items-end justify-between">
                <p>
                  <span className="text-sm text-white/60">Starting at </span>
                  <span className="font-display text-2xl font-bold">{formatPrice(slide.price)}</span>
                </p>
                <a
                  href={whatsappLink(`Hi Trekkers Clan! I'm interested in the ${slide.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-sun"
                >
                  Enquire <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-5 flex gap-2">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show ${s.title}`}
                    className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
                  >
                    <span
                      className={`absolute inset-y-0 left-0 rounded-full bg-sun ${i === active ? "w-full" : i < active ? "w-full opacity-60" : "w-0"}`}
                      style={i === active ? { transition: `width ${INTERVAL}ms linear`, animation: `none` } : undefined}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-ink/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 text-sm font-semibold text-white/85 lg:px-8">
          <span className="flex items-center gap-2"><Shield className="h-5 w-5 text-sun" /> Safety-first: gear double-checked</span>
          <span className="hidden items-center gap-2 sm:flex"><Users className="h-5 w-5 text-sun" /> Solo-traveller friendly groups</span>
          <span className="hidden items-center gap-2 md:flex"><Bowl className="h-5 w-5 text-sun" /> Home-style, unlimited food</span>
        </div>
      </div>
    </section>
  );
}
