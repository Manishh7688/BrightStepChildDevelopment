import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  image = "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&q=80",
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0C2523] text-white">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,37,35,0.9),rgba(12,37,35,0.78),rgba(12,37,35,0.5))]" />
      <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16 md:py-20">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#E8C16B]">{eyebrow}</div>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">{description}</p>
          {(primaryLabel || secondaryLabel) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {primaryLabel && primaryHref && (
                <Link href={primaryHref} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8C16B] px-6 py-3 text-sm font-bold text-[#0C2523] transition hover:bg-[#F0D08A]">
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {secondaryLabel && secondaryHref && (
                <Link href={secondaryHref} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/28 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/18">
                  {secondaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
