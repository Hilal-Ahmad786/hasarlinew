import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function ServiceCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Aracınızı Bugün Değerlendirelim
        </h2>
        <p className="mt-3 text-white/85">30 dk içinde teklif • Ücretsiz çekici • Aynı gün devir</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a href="tel:+905369298606" className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold shadow hover:opacity-95">
            <FaPhoneAlt className="h-4 w-4" /> Uzmanı Ara
          </a>
          <a href="https://wa.me/905369298606" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white shadow hover:opacity-95" style={{backgroundColor:"#25D366"}}>
            <FaWhatsapp className="h-5 w-5" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
