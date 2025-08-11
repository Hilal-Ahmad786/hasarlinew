import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

type HeroStat = { label: string; value: string; sub?: string };

type Props = {
  city: string;
  titleSuffix: string;
  description?: string;
  /** pass Tailwind classes, e.g. "from-sky-900" */
  gradientFrom: string;
  /** pass Tailwind classes, e.g. "to-emerald-700" */
  gradientTo: string;
  tags?: string[];
  highlights?: string[]; // bullet list on the glass card
  stats?: HeroStat[];    // numbers on the glass card
};

export default function CityHero({
  city,
  titleSuffix,
  description = "Ücretsiz ekspertiz, aynı gün devir ve anında ödeme.",
  gradientFrom,
  gradientTo,
  tags = ["Ücretsiz Çekici", "Yerinde Ekspertiz", "Hızlı Teklif"],
  highlights = [
    "30 dk içinde teklif",
    "Noter + sözleşme + fatura",
    "Tüm Marmara’da çekici",
    "Anında nakit/EFT",
  ],
  stats = [
    { value: "48 dk", label: "Teklif" },
    { value: "%96", label: "Memnuniyet" },
    { value: "7/24", label: "Destek" },
  ],
}: Props) {
  return (
    <section className={`relative overflow-hidden text-white bg-gradient-to-br ${gradientFrom} ${gradientTo}`}>
      {/* ambient glow + vignette */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-28 h-[46rem] w-[46rem] rounded-full bg-white/10 blur-3xl opacity-25" />
        <div className="absolute -bottom-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-black/20 blur-2xl opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_60%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-18">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          {/* LEFT: headline */}
          <div>
            <p className="text-white/85 tracking-widest uppercase text-sm">Marmara Bölgesi Uzman Alım Merkezi</p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
              {city} {titleSuffix}
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/90">
              {description}
            </p>

            {/* badges */}
            {tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white/95 backdrop-blur-md shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+905369298606"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold shadow hover:opacity-95"
                aria-label="Telefonla ara"
              >
                <FaPhoneAlt className="h-4 w-4" />
                Uzmanı Ara
              </a>
              <a
                href="https://wa.me/905369298606"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white shadow hover:opacity-95"
                style={{ backgroundColor: "#25D366" }}
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT: glass card */}
          <div className="md:justify-self-end">
            <div className="rounded-[28px] bg-white/8 ring-1 ring-white/15 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
              <h3 className="text-2xl font-bold">Neden Biz?</h3>
              <ul className="mt-4 space-y-3 text-white/90">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* stats row */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-white/6 ring-1 ring-white/10 px-6 py-5 text-center backdrop-blur-md"
                  >
                    <div className="text-3xl font-extrabold">{s.value}</div>
                    <div className="mt-1 text-white/90">{s.label}</div>
                    {s.sub && <div className="text-sm text-white/70">{s.sub}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
