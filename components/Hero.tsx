// components/home/Hero.tsx
import Link from "next/link";

const PHONE = "0536 929 86 06";
const WA = "https://wa.me/905369298606";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 on-dark">
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(900px_360px_at_15%_25%,white,transparent_60%),radial-gradient(650px_260px_at_85%_35%,white,transparent_60%)]" />
      <div className="relative container py-20 sm:py-28 text-center">
        <p className="uppercase tracking-widest text-white/80">Marmara Bölgesi Uzman Alım Merkezi</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">Hasarlı • Pert • Motor Arızalı Araç Alımı</h1>
        <p className="mt-4 text-white/90">
          Ücretsiz ekspertiz, <span className="font-semibold">aynı gün devir</span> ve{" "}
          <span className="font-semibold">anında ödeme</span>.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="badge bg-white/10 text-white border border-white/20">Ücretsiz Çekici</span>
          <span className="badge bg-white/10 text-white border border-white/20">Yerinde Ekspertiz</span>
          <span className="badge bg-white/10 text-white border border-white/20">Hızlı Teklif</span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="btn bg-brand-600 text-white hover:bg-brand-700">
            📞 Uzmanı Ara
          </a>
          <a
            href={WA}
            className="btn text-white"
            style={{ backgroundColor: "#25D366" }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#128C7E")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#25D366")}
          >
            💬 WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
