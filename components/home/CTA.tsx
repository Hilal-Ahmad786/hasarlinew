import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";

export default function CTA() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-cyan-800 to-slate-900">
      {/* Ambient cyan lights */}
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(600px_280px_at_20%_30%,#67e8f9_0%,transparent_60%),radial-gradient(520px_240px_at_80%_60%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Aracınızı Hemen Değerlendirelim</h2>
        <p className="mt-2 text-lg text-slate-200">En uygun fiyat, aynı gün devir ve ödeme.</p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:+90${PHONE.replace(/\D/g, "")}`}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20"
          >
            <PhoneIcon className="h-5 w-5" />
            Hemen Ara
          </a>
          <a
            href={WA}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-lg bg-[#25D366] hover:bg-[#128C7E] transition"
          >
            <WhatsAppIcon className="h-5 w-5 text-white" />
            WhatsApp: Teklif Al
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-slate-200">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm backdrop-blur">Ücretsiz Çekici</span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm backdrop-blur">Yerinde Ekspertiz</span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm backdrop-blur">Hızlı Teklif</span>
        </div>
      </div>

      {/* Subtle separator glow so Footer feels distinct */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </section>
  );
}
