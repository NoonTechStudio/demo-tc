import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Gallery from "../../components/Gallery";
import PackageCard from "../../components/PackageCard";
import ShareButton from "../../components/ShareButton";
import {
  ArrowRight,
  Bag,
  Calendar,
  Check,
  Clock,
  Compass,
  Mountain,
  Phone,
  Pin,
  Plus,
  Sparkle,
  Users,
  WhatsApp,
} from "../../components/Icons";
import { CONTACT, INTERNATIONAL, PACKAGES, getPackage, whatsappLink } from "../../lib/data";

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const pkg = getPackage(slug);
  if (!pkg) return {};
  return {
    title: `${pkg.title} (${pkg.duration})`,
    description: `${pkg.tagline}. ${pkg.overview[0].slice(0, 140)}…`,
    openGraph: { images: [pkg.hero] },
  };
}

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "highlights", label: "Highlights" },
  { id: "itinerary", label: "Itinerary" },
  { id: "inclusions", label: "Inclusions" },
  { id: "carry", label: "Things to carry" },
];

export default function PackagePage(props: PageProps<"/packages/[slug]">) {
  // Read the URL param inside Suspense so the route's App Shell stays shareable
  // across links (Partial Prefetching / instant navigations).
  return (
    <Suspense fallback={<PackageSkeleton />}>
      <PackageView params={props.params} />
    </Suspense>
  );
}

function PackageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading package">
      <div className="h-[88svh] min-h-[600px] animate-pulse bg-gradient-to-b from-ink-soft to-ink" />
      <div className="relative z-20 mx-auto -mt-8 max-w-7xl px-5 lg:px-8">
        <div className="h-24 animate-pulse rounded-3xl bg-white shadow-xl shadow-ink/10" />
      </div>
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="h-[420px] animate-pulse rounded-2xl bg-sand sm:h-[480px]" />
      </div>
    </div>
  );
}

async function PackageView({ params }: { params: PageProps<"/packages/[slug]">["params"] }) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const enquiry = whatsappLink(
    `Hi Trekkers Clan! I'm interested in the ${pkg.title} package (${pkg.duration}). Please share pricing and upcoming dates.`,
  );
  const related = INTERNATIONAL.filter((c) => c.slug !== pkg.slug).slice(0, 4);

  const facts = [
    { Icon: Clock, label: "Duration", value: pkg.duration },
    { Icon: Mountain, label: "Difficulty", value: pkg.difficulty },
    { Icon: Calendar, label: "Best time", value: pkg.bestTime },
    { Icon: Users, label: "Group", value: pkg.groupType },
  ];

  return (
    <>
      {/* ------------------------------------------------ Hero */}
      <section className="relative isolate h-[88svh] min-h-[600px] overflow-hidden bg-ink">
        <Image src={pkg.hero} alt={pkg.title} fill sizes="100vw" preload loading="eager" className="kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/10 to-ink" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 lg:px-8">
          <nav className="rise flex items-center gap-2 text-sm font-medium text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/#destinations" className="hover:text-white">{pkg.region}</Link>
            <span>/</span>
            <span className="text-white">{pkg.title}</span>
          </nav>
          <div className="rise mt-5 flex flex-wrap gap-2" style={{ animationDelay: "100ms" }}>
            <span className="rounded-full bg-sun px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">{pkg.difficulty}</span>
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">{pkg.duration}</span>
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">{pkg.category}</span>
          </div>
          <h1
            className="rise mt-5 font-display text-[clamp(3.5rem,10vw,8rem)] font-extrabold leading-[0.9] tracking-tight text-white"
            style={{ animationDelay: "180ms" }}
          >
            {pkg.title}
          </h1>
          <p className="rise mt-4 font-display text-2xl font-medium text-white/85 sm:text-3xl" style={{ animationDelay: "260ms" }}>
            {pkg.tagline}
          </p>

          {/* Route */}
          <div className="rise mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-white/80" style={{ animationDelay: "340ms" }}>
            <Pin className="h-5 w-5 text-sun" />
            {pkg.route.map((stop, i) => (
              <span key={`${stop}-${i}`} className="flex items-center gap-3">
                {stop}
                {i < pkg.route.length - 1 && <span className="h-px w-6 bg-sun/70" />}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Quick facts */}
      <section className="relative z-20 mx-auto -mt-8 max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 shadow-xl shadow-ink/10 lg:grid-cols-4">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 bg-white p-5 sm:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sand text-ember">
                <Icon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink/50">{label}</span>
                <span className="block font-display text-base font-bold sm:text-lg">{value}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Body */}
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Gallery images={pkg.gallery} title={pkg.title} />

        {/* Section nav */}
        <div className="sticky top-[68px] z-30 -mx-5 mt-12 border-b border-ink/10 bg-cream/90 px-5 backdrop-blur-lg lg:mx-0 lg:px-0">
          <nav className="no-scrollbar flex gap-1 overflow-x-auto py-3">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition hover:bg-ink hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 space-y-20">
            {/* Overview */}
            <section id="overview" className="scroll-mt-40">
              <Heading kicker="01" title="Overview" />
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/75">
                {pkg.overview.map((para, i) => (
                  <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-extrabold first-letter:leading-[0.8] first-letter:text-ember" : ""}>
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {/* Highlights */}
            <section id="highlights" className="scroll-mt-40">
              <Heading kicker="02" title="Highlights" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <div key={h} className="flex gap-4 rounded-2xl border border-ink/8 bg-white p-5 shadow-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sunset text-white">
                      <Sparkle className="h-5 w-5" />
                    </span>
                    <p className="leading-relaxed text-ink/80">{h}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Itinerary */}
            <section id="itinerary" className="scroll-mt-40">
              <Heading kicker="03" title="Day-by-day itinerary" />
              <ol className="relative mt-10 space-y-4 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-0.5 before:bg-gradient-to-b before:from-sun before:to-flame">
                {pkg.itinerary.map((d, i) => (
                  <li key={d.day} className="relative pl-20">
                    <span className="absolute left-0 top-2 grid h-14 w-14 place-items-center rounded-2xl bg-ink font-display text-white shadow-lg ring-4 ring-cream">
                      <span className="text-center leading-none">
                        <span className="block text-[9px] font-semibold uppercase tracking-widest text-sun">Day</span>
                        <span className="block text-xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
                      </span>
                    </span>
                    <details open={i === 0} className="group rounded-2xl border border-ink/8 bg-white shadow-sm open:shadow-lg">
                      <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 sm:p-6">
                        <span className="font-display text-lg font-bold sm:text-xl">{d.title}</span>
                        <span className="chev grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sand text-ink transition duration-300">
                          <Plus className="h-5 w-5" />
                        </span>
                      </summary>
                      <p className="px-5 pb-6 leading-relaxed text-ink/70 sm:px-6">{d.description}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </section>

            {/* Inclusions */}
            <section id="inclusions" className="scroll-mt-40">
              <Heading kicker="04" title="What's included" />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-moss text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-ink/80">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Things to carry */}
            <section id="carry" className="scroll-mt-40">
              <Heading kicker="05" title="Things to carry" />
              <div className="mt-8 rounded-3xl bg-ink p-7 text-white sm:p-9">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {pkg.thingsToCarry.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Bag className="mt-0.5 h-5 w-5 shrink-0 text-sun" />
                      <span className="text-white/85">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* ------------------------------------------------ Booking card */}
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl shadow-ink/15">
              <div className="relative bg-ink p-7 text-white">
                <div className="topo absolute inset-0" aria-hidden />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-sun">Package price</p>
                  <p className="mt-2 font-display text-4xl font-extrabold">On request</p>
                  <p className="mt-1 text-sm text-white/60">Customised to your group size & travel dates</p>
                </div>
              </div>
              <div className="space-y-5 p-7">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center justify-between border-b border-ink/8 pb-3">
                    <span className="flex items-center gap-2 text-ink/60"><Clock className="h-4 w-4" /> Duration</span>
                    <span className="font-bold">{pkg.nights} Nights · {pkg.days} Days</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-ink/8 pb-3">
                    <span className="flex items-center gap-2 text-ink/60"><Compass className="h-4 w-4" /> Starts</span>
                    <span className="font-bold">{pkg.route[0]}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-ink/60"><Mountain className="h-4 w-4" /> Level</span>
                    <span className="font-bold">{pkg.difficulty}</span>
                  </li>
                </ul>

                <a
                  href={enquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg shadow-[#25D366]/30 transition hover:brightness-105"
                >
                  <WhatsApp className="h-5 w-5" /> Get price on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:+${CONTACT.phoneIntl}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm font-bold transition hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <Phone className="h-5 w-5" /> Call us
                  </a>
                  <ShareButton
                    title={pkg.title}
                    className="flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm font-bold transition hover:border-ink hover:bg-ink hover:text-white"
                  />
                </div>
                <p className="flex items-center justify-center gap-2 text-center text-xs text-ink/50">
                  <Check className="h-4 w-4 text-moss" /> Free consultation · No obligation
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ------------------------------------------------ Related */}
      <section className="bg-sand py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Keep exploring</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">More international journeys</h2>
            </div>
            <Link href="/#destinations" className="hidden shrink-0 items-center gap-2 font-bold text-ember sm:inline-flex">
              View all <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((c) => (
              <PackageCard key={c.title} card={c} sizes="(max-width: 1024px) 50vw, 25vw" />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 p-3 backdrop-blur-lg lg:hidden">
        <div className="flex items-center gap-3 pr-16">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-bold">{pkg.title}</p>
            <p className="text-xs text-ink/60">{pkg.duration} · Price on request</p>
          </div>
          <a href={enquiry} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sunset px-5 py-3 text-sm font-bold text-white">
            Enquire <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-display text-sm font-bold text-ember">{kicker}</span>
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <span className="h-px flex-1 bg-ink/10" />
    </div>
  );
}
