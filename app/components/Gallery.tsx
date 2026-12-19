"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Close } from "./Icons";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const shown = images.slice(0, 5);
  const extra = images.length - shown.length;

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  return (
    <>
      <div className="grid h-[420px] grid-cols-4 grid-rows-2 gap-3 sm:h-[480px]">
        {shown.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            className={`group relative overflow-hidden rounded-2xl bg-sand ${
              i === 0 ? "col-span-4 row-span-1 sm:col-span-2 sm:row-span-2" : "hidden sm:block"
            }`}
            aria-label={`Open photo ${i + 1} of ${title}`}
          >
            <Image
              src={src}
              alt={`${title} photo ${i + 1}`}
              fill
              sizes={i === 0 ? "(max-width: 640px) 100vw, 40vw" : "20vw"}
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/15" />
            {i === shown.length - 1 && extra > 0 && (
              <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-2xl font-bold text-white">
                +{extra} photos
              </span>
            )}
          </button>
        ))}
        {/* mobile: second row thumbnails */}
        <div className="col-span-4 grid grid-cols-3 gap-3 sm:hidden">
          {images.slice(1, 4).map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(i + 1)}
              className="relative overflow-hidden rounded-xl"
              aria-label={`Open photo ${i + 2} of ${title}`}
            >
              <Image src={src} alt="" fill sizes="33vw" className="object-cover" />
              {i === 2 && images.length > 4 && (
                <span className="absolute inset-0 grid place-items-center bg-ink/55 font-bold text-white">
                  +{images.length - 4}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="font-display font-semibold">
              {title} <span className="text-white/50">· {open + 1} / {images.length}</span>
            </p>
            <button type="button" onClick={close} className="rounded-full p-2 hover:bg-white/10" aria-label="Close gallery">
              <Close className="h-7 w-7" />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={`${title} photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Previous photo"
            >
              <ArrowRight className="h-6 w-6 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Next photo"
            >
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
          <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto px-5 py-4" onClick={(e) => e.stopPropagation()}>
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setOpen(i)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${i === open ? "ring-2 ring-sun" : "opacity-50 hover:opacity-100"}`}
                aria-label={`Show photo ${i + 1}`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
