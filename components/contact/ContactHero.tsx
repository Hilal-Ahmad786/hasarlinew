import Link from "next/link";
import PhoneIcon from "../icons/Phone";
import WhatsAppIcon from "../icons/WhatsApp";

export default function ContactHero() {
  const PHONE_HUMAN = "0536 929 86 06";
  const PHONE_TEL = "+905369298606";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-800 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(80rem_40rem_at_20%_-10%,rgba(34,211,238,.25),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <p className="text-cyan-300/90 tracking-widest text-xs md:text-sm font-semibold">
          MARMARA BÖLGESİ UZMAN ALIM MERKEZİ
        </p>
        <h1 className="mt-3 text-4xl md:text-6xl font-extrabold leading-tight">
          Hemen Ulaşın — <span className="text-cyan-300">Anında</span> Yanıt
        </h1>
        <p className="mt-4 max-w-2xl text-slate-200 text-lg">
          Ücretsiz ekspertiz, aynı gün noter devri ve anında ödeme. Telefon, WhatsApp veya form ile bize ulaşabilirsiniz.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {/* Phone: higher contrast (cyan bg + white text) */}
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-3 font-semibold shadow-lg shadow-cyan-900/20 ring-1 ring-white/10"
            aria-label={`Uzmanı ara ${PHONE_HUMAN}`}
          >
            <PhoneIcon className="h-5 w-5 text-white" />
            Uzmanı Ara • {PHONE_HUMAN}
          </a>

          {/* WhatsApp: official colors */}
          <a
            href={WA}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#128C7E] px-5 py-3 font-semibold text-white shadow-lg"
            aria-label="WhatsApp ile yaz"
          >
            <WhatsAppIcon className="h-5 w-5 text-white" />
            WhatsApp
          </a>

          <Link
            href="#iletisim-formu"
            className="inline-flex items-center gap-2 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 px-5 py-3 font-semibold shadow"
          >
            Formu Doldur
          </Link>
        </div>
      </div>
    </section>
  );
}
