import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  action?: ReactNode;
};

export default function SectionHeading({ eyebrow, title, description, align = "left", dark, action }: Props) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-6 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] ${center ? "justify-center" : ""} text-ember`}>
          <span className="h-px w-8 bg-ember" /> {eyebrow}
        </p>
        <h2
          className={`mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/65" : "text-ink/65"}`}>{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
