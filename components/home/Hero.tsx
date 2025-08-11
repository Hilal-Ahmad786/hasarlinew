import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";

export default function Hero() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(700px_300px_at_15%_20%,#67e8f9_0%,transparent_60%),radial-gradient(600px_260px_at_85%_15%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-center lg:text-left">
            <p className="text-cyan-300/90 tracking-widest uppercase text-xs">Marmara Bölgesi Uzman Alım Merkezi</p>
            <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold text-white leading-tight">Hasarlı • Pert • Motor Arızalı Araç Alımı</h1>
            <p className="mt-5 text-slate-200/90 text-lg">
              Ücretsiz ekspertiz, <span className="font-semibold text-white">aynı gün devir</span> ve <span className="font-semibold text-white">anında ödeme</span>.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {["Ücretsiz Çekici","Yerinde Ekspertiz","Hızlı Teklif"].map(t=>(
                <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">{t}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20" aria-label="Telefonla ara">
                <PhoneIcon className="h-5 w-5" /> Uzmanı Ara
              </a>
              <a href={WA} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-lg bg-[#25D366] hover:bg-[#128C7E] transition" aria-label="WhatsApp ile yaz">
                <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-tr from-cyan-500/30 via-cyan-300/20 to-transparent blur-2xl" />
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur shadow-[0_0_0_1px_rgba(255,255,255,.04)]">
              <h3 className="text-white text-xl font-semibold">Neden Biz?</h3>
              <ul className="mt-4 space-y-3 text-slate-200/90">
                <li>• 30 dk içinde teklif</li>
                <li>• Noter + sözleşme + fatura</li>
                <li>• Tüm Marmara’da çekici</li>
                <li>• Anında nakit/EFT</li>
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  ["48 dk","Teklif"],
                  ["%96","Memnuniyet"],
                  ["7/24","Destek"],
                ].map(([a,b])=>(
                  <div key={b} className="rounded-2xl border border-white/10 bg-white/5 py-4">
                    <div className="text-2xl font-extrabold text-white">{a}</div>
                    <div className="text-slate-300 text-sm">{b}</div>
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
