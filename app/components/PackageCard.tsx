import Image from "next/image";
import Link from "next/link";
import { type Card, formatPrice, whatsappLink } from "../lib/data";
import { ArrowRight, Clock } from "./Icons";

type Props = {
  card: Card;
  className?: string;
  sizes?: string;
  tall?: boolean;
};

export default function PackageCard({ card, className = "", sizes = "(max-width: 768px) 80vw, 25vw", tall }: Props) {
  const inner = (
    <>
      <Image
        src={card.image}
        alt={card.title}
        fill
        sizes={sizes}
        className="object-cover transition duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

      <div className="absolute left-4 top-4 flex gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
          <Clock className="h-3.5 w-3.5" /> {card.duration}
        </span>
        {card.slug && (
          <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">Full itinerary</span>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-2xl font-bold leading-tight text-white">{card.title}</h3>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-white/80">
            {card.price === null ? (
              <span className="text-sm font-semibold">Price on request</span>
            ) : (
              <>
                <span className="text-xs uppercase tracking-wider text-white/60">from </span>
                <span className="font-display text-xl font-bold text-sun">{formatPrice(card.price)}</span>
              </>
            )}
          </p>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition duration-300 group-hover:bg-sun group-hover:rotate-[-45deg]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </>
  );

  const cls = `group relative block overflow-hidden rounded-3xl bg-ink-soft shadow-lg shadow-ink/10 ${
    tall ? "aspect-[3/4]" : "aspect-[4/5]"
  } ${className}`;

  if (card.slug) {
    return (
      <Link href={`/packages/${card.slug}`} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={whatsappLink(`Hi Trekkers Clan! I'm interested in the ${card.title} trip (${card.duration}).`)}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
    >
      {inner}
    </a>
  );
}
