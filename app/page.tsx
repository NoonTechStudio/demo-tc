import Image from "next/image";
import Link from "next/link";
import HeroSlider from "./components/HeroSlider";
import PackageCard from "./components/PackageCard";
import SectionHeading from "./components/SectionHeading";
import { ArrowRight, Bowl, Clock, Compass, Mountain, Quote, Shield, Users } from "./components/Icons";
import { CATEGORIES, HIMALAYAN, INTERNATIONAL, PACKAGES, TESTIMONIALS, TOP_EVENTS, whatsappLink } from "./lib/data";

export default function Home() {
  const [bhutan, nepal] = PACKAGES;
  const otherInternational = INTERNATIONAL.filter((c) => !c.slug);

  return (
    <>
      <HeroSlider />

      {/* ------------------------------------------------ Featured packages */}
      <section id="destinations" className="relative mx-auto max-w-7xl scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Winter Holiday Special"
          title={
            <>
              Cross borders, <span className="text-sunset">not comfort zones.</span>
            </>
          }
          description="Hand-crafted international journeys with day-by-day itineraries, comfortable stays and our team with you all the way."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[bhutan, nepal].map((p, idx) => (
            <Link
              key={p.slug}
              href={`/packages/${p.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink sm:aspect-[16/12] lg:aspect-[4/4.4]"
            >
              <Image
                src={p.hero}
                alt={p.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
              <span className="absolute right-6 top-6 font-display text-7xl font-extrabold text-white/15">
                0{idx + 1}
              </span>
              <div className="absolute left-6 top-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {p.region}
                </span>
                <span className="rounded-full bg-sun px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
                  {p.difficulty}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">{p.tagline}</p>
                <h3 className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
                  {p.title}
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white/80">
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-sun" /> {p.duration}</span>
                  <span className="flex items-center gap-2"><Compass className="h-4 w-4 text-sun" /> {p.route.slice(0, 3).join(" · ")}…</span>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-6">
                  <span className="text-white/70">
                    <span className="block text-xs uppercase tracking-wider text-white/50">Pricing</span>
                    <span className="font-display text-lg font-bold text-white">On request</span>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-ink transition group-hover:bg-sun">
                    View itinerary <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {otherInternational.map((c) => (
            <PackageCard key={c.title} card={c} sizes="(max-width: 1024px) 50vw, 25vw" />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Top events */}
      <section id="events" className="scroll-mt-20 bg-sand py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Top events"
            title="This season's top adventures"
            description="Night treks, sunrise summits, lakeside camping, waterfall rappelling and desert getaways — pick your next thrill."
            action={
              <a
                href={whatsappLink("Hi Trekkers Clan! What events are coming up this month?")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 font-bold text-ember hover:gap-3 transition-all"
              >
                Ask for this month&apos;s calendar <ArrowRight className="h-5 w-5" />
              </a>
            }
          />
        </div>
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))]">
          {TOP_EVENTS.map((c) => (
            <PackageCard key={c.title} card={c} className="w-[72vw] shrink-0 snap-start sm:w-[320px]" tall />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Categories */}
      <section id="categories" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          align="center"
          eyebrow="Choose your vibe"
          title="Every kind of adventure"
          description="Whether you crave an adrenaline rush or a peaceful yatra, there's a trail with your name on it."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <a
              key={cat.name}
              href={whatsappLink(`Hi Trekkers Clan! Show me your upcoming ${cat.name} trips.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-3xl bg-ink ${
                i === 0
                  ? "col-span-2 aspect-[2/1] sm:row-span-2 sm:aspect-auto"
                  : i === 7
                    ? "col-span-2 aspect-[2/1] sm:aspect-auto"
                    : "aspect-square"
              }`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <span className="font-display text-2xl font-bold text-white">{cat.name}</span>
                <span className="grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-sun text-ink opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Himalayan */}
      <section id="himalayan" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white lg:py-32">
        <div className="topo absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Himalayan treks"
            title={
              <>
                Where the air is thin <br className="hidden sm:block" />
                and the <span className="text-sunset">views are endless.</span>
              </>
            }
            description="Snow-draped meadows, summit sunrises and starry campsites in the Garhwal Himalaya."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {HIMALAYAN.map((c, i) => (
              <PackageCard
                key={c.title}
                card={c}
                className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-1" : ""}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                tall
              />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Why us */}
      <section id="why-us" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src={TOP_EVENTS[0].image} alt="Trekkers on a forest trail" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 w-56 overflow-hidden rounded-3xl border-8 border-cream shadow-2xl sm:w-64">
              <div className="relative aspect-square">
                <Image src={HIMALAYAN[0].image} alt="Himalayan summit" fill sizes="256px" className="object-cover" />
              </div>
            </div>
            <div className="absolute -left-4 top-8 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
              <Image src="/logo.png" alt="" width={44} height={44} className="rounded-full" />
              <div>
                <p className="font-display text-sm font-bold">United by mountains</p>
                <p className="text-xs text-ink/60">Sahyadris to the Himalayas</p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Why Trekkers Clan"
              title="More than a trip. A clan you belong to."
              description="Our trekkers keep coming back — and they tell us exactly why."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                { Icon: Shield, title: "Safety, double-checked", text: "Helmets and harnesses for everyone, checked twice before every zipline and rappel." },
                { Icon: Users, title: "Solo-friendly groups", text: "Join alone, leave with friends. Our leaders make sure no one feels like an outsider." },
                { Icon: Bowl, title: "Food that feels like home", text: "Fresh, hearty and unlimited — trekkers rave about it on every review." },
                { Icon: Mountain, title: "Crowd-smart planning", text: "Early starts and smart routes so you beat the sun and the weekend crowds." },
              ].map(({ Icon, title, text }) => (
                <div key={title} className="rounded-3xl border border-ink/8 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sunset text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Reviews */}
      <section id="reviews" className="scroll-mt-20 bg-sand py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading align="center" eyebrow="Feedback" title="Stories from the trail" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.name}
                className={`flex flex-col justify-between rounded-3xl p-7 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${
                  i === 4 ? "sm:col-span-2 lg:col-span-2" : ""
                } ${i === 1 ? "bg-ink text-white" : "bg-white"} shadow-sm`}
              >
                <Quote className={`h-8 w-8 ${i === 1 ? "text-sun" : "text-ember"}`} />
                <blockquote className={`mt-4 text-[17px] leading-relaxed ${i === 1 ? "text-white/85" : "text-ink/80"}`}>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sunset font-display font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-bold">{t.name}</span>
                    <span className={`block text-sm ${i === 1 ? "text-white/55" : "text-ink/55"}`}>{t.trip}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
