import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";
export default function CityCTA({ city }: { city: string }) {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-cyan-800 to-slate-900">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(600px_280px_at_20%_30%,#67e8f9_0%,transparent_60%),radial-gradient(520px_240px_at_80%_60%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
        <h2 className="text-3xl font-bold text-white">{city}’da Hemen Teklif Alın</h2>
        <p className="mt-2 text-lg text-slate-200">Ücretsiz çekici • Yerinde ekspertiz • Aynı gün devir</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20">
            <PhoneIcon className="h-5 w-5" /> Hemen Ara
          </a>
          <a href={WA} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white bg-[#25D366] hover:bg-[#128C7E] transition shadow-lg">
            <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
