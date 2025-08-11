import { FaWhatsapp } from "react-icons/fa";
import PhoneIcon from "../icons/Phone";
import WhatsAppIcon from "../icons/WhatsApp";

type Stat = { label: string; value: string };

type Props = {
  service: string;
  description: string;
  gradientFrom: string;   // e.g. "from-cyan-700"
  gradientTo: string;     // e.g. "to-emerald-700"
  tags: string[];
  // New: support both API styles
  stats?: Stat[];
  stat1?: Stat;
  stat2?: Stat;
  stat3?: Stat;
};

export default function ServiceHero({
  service,
  description,
  gradientFrom,
  gradientTo,
  tags,
  stats,
  stat1,
  stat2,
  stat3,
}: Props) {
  // Prefer array prop; otherwise build from stat1/2/3
  const computedStats: Stat[] =
    stats && stats.length
      ? stats
      : ([stat1, stat2, stat3].filter(Boolean) as Stat[]);

  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className={`relative overflow-hidden`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-90`} />
      <div className="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_0%_0%,rgba(255,255,255,0.08),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-cyan-200/90 font-semibold tracking-widest uppercase text-xs sm:text-sm">
              Marmara Bölgesi Uzman Alım Merkezi
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
              {service}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-white/80 max-w-2xl">
              {description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-full bg-white/10 text-white/90 px-3 py-1 text-sm border border-white/20 backdrop-blur"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:+90${PHONE.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 bg-white/15 hover:bg-white/20 text-white font-semibold border border-white/20"
              >
                <PhoneIcon className="h-5 w-5 text-white" />
                Uzmanı Ara · {PHONE}
              </a>
              <a
                href={WA}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold shadow-lg"
              >
                <WhatsAppIcon className="h-5 w-5 text-white" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:justify-self-end w-full">
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur p-6 sm:p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Neden Biz?</h3>
              <ul className="space-y-2 text-white/90">
                <li>• 30–60 dk içinde teklif</li>
                <li>• Noter + sözleşme + fatura</li>
                <li>• Tüm Marmara’da çekici</li>
                <li>• Anında nakit/EFT</li>
              </ul>

              {!!computedStats.length && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {computedStats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-white/15 bg-white/10 p-4 text-center"
                    >
                      <div className="text-2xl font-extrabold">{s.value}</div>
                      <div className="text-xs uppercase tracking-wide text-white/70 mt-1">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
