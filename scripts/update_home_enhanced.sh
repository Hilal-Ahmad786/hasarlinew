#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# ---------- components/home/Hero.tsx ----------
write components/home/Hero.tsx <<'TSX'
export default function Hero() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      {/* Ambient lights */}
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(700px_300px_at_15%_20%,#67e8f9_0%,transparent_60%),radial-gradient(600px_260px_at_85%_15%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: copy */}
          <div className="text-center lg:text-left">
            <p className="text-cyan-300/90 tracking-widest uppercase text-xs">Marmara Bölgesi Uzman Alım Merkezi</p>
            <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold text-white leading-tight">
              Hasarlı • Pert • Motor Arızalı Araç Alımı
            </h1>
            <p className="mt-5 text-slate-200/90 text-lg">
              Ücretsiz ekspertiz, <span className="font-semibold text-white">aynı gün devir</span> ve{" "}
              <span className="font-semibold text-white">anında ödeme</span>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {["Ücretsiz Çekici", "Yerinde Ekspertiz", "Hızlı Teklif"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur transition hover:border-cyan-300/40"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href={`tel:+90${PHONE.replace(/\D/g, "")}`}
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20"
                aria-label="Telefonla ara"
              >
                📞 Uzmanı Ara
              </a>
              <a
                href={WA}
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white transition shadow-lg"
                style={{ backgroundColor: "#25D366" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#128C7E")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
                aria-label="WhatsApp ile yaz"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Right: highlight card */}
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
                  ["48 dk", "Teklif"],
                  ["%96", "Memnuniyet"],
                  ["7/24", "Destek"],
                ].map(([a, b]) => (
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
TSX

# ---------- components/home/TrustBar.tsx ----------
write components/home/TrustBar.tsx <<'TSX'
export default function TrustBar() {
  const items = [
    ["4.9/5", "Google Yorum"],
    ["10k+", "Araç Değerlendirme"],
    ["7/24", "Destek"],
    ["%100", "Şeffaf Fiyat"],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {items.map(([big, small]) => (
            <div
              key={small}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:shadow-md hover:border-cyan-200"
            >
              <div className="text-2xl font-extrabold text-slate-900">{big}</div>
              <div className="text-slate-500">{small}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/ServicesGrid.tsx ----------
write components/home/ServicesGrid.tsx <<'TSX'
import Link from "next/link";

export default function ServicesGrid() {
  const cards = [
    { href: "/hizmetler/kazali-arac-alan", icon: "🚗", title: "Kazalı Araç", desc: "Kaza sonrası araçlarınız için değerinde teklif." },
    { href: "/hizmetler/hasarli-arac-alan", icon: "🛠️", title: "Hasarlı Araç", desc: "Mekanik/kaporta hasarlı araçlarda hızlı alım." },
    { href: "/hizmetler/pert-arac-alan", icon: "⚠️", title: "Pert Araç", desc: "Pert kayıtlı araçlarda profesyonel alım." },
    { href: "/hizmetler/motor-arali-arac-alan", icon: "🧰", title: "Motor Arızalı", desc: "Motor arızalı araçlarda ücretsiz ekspertiz." },
  ];
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Hizmetlerimiz</h2>
        <p className="mt-2 text-slate-600 text-center">Şeffaf süreç, hızlı teklif, güvenli devir.</p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:-translate-y-0.5 hover:border-cyan-200"
            >
              <div className="absolute inset-x-0 -top-0.5 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl">{c.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-1 text-slate-600">{c.desc}</p>
              <div className="mt-4 inline-flex items-center text-cyan-700 font-semibold">
                İncele <span className="ml-1 transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/VehicleIssuesGrid.tsx ----------
write components/home/VehicleIssuesGrid.tsx <<'TSX'
export default function VehicleIssuesGrid() {
  const issues = [
    ["Motor Blok", "Blok çatlağı, yatak sarma, piston/segman arızaları."],
    ["Silindir Kapağı", "Conta yanığı, çatlak, supap/valf hasarı."],
    ["Elektrik/ECU", "Beyin arızası, sensör/enjektör problemleri."],
    ["Şanzıman", "Otomatik/manuel vites kutusu arızaları."],
    ["Kaporta/Şasi", "Ağır hasar, şasi düzeltme gerektiren durumlar."],
    ["Pert/Sigorta", "Pert kayıtlı, ağır hasarlı, sigorta çıkması."],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Aldığımız Hasar Türleri</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {issues.map(([t, d]) => (
            <div
              key={t}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-cyan-200"
            >
              <h3 className="text-lg font-semibold text-slate-900">{t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
              <div className="mt-4 flex gap-2">
                {["Ekspertiz", "Teklif", "Devir"].map((tag) => (
                  <span key={tag} className="text-xs rounded-full bg-slate-100 px-2 py-1 text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/ProcessTimeline.tsx ----------
write components/home/ProcessTimeline.tsx <<'TSX'
export default function ProcessTimeline() {
  const steps = [
    ["Ücretsiz İnceleme", "Yerinizde/yerimizde detaylı kontrol."],
    ["Hızlı Teklif", "30 dk içinde adil fiyat."],
    ["Nakit Ödeme", "Anında nakit/EFT."],
    ["Aynı Gün Devir", "Noter ve çekici aynı gün."],
  ];
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sürecimiz</h2>
        <div className="mt-10 relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* connector line for md+ */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          {steps.map(([title, desc], i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-white font-bold shadow-lg">
                {i + 1}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/StatsStrip.tsx ----------
write components/home/StatsStrip.tsx <<'TSX'
export default function StatsStrip() {
  const stats = [
    ["+12 yıl", "Sektör Deneyimi"],
    ["48 dk", "Ortalama Teklif Süresi"],
    ["%96", "Memnuniyet"],
    ["7/24", "Destek & Çekici"],
  ];
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(([big, small]) => (
          <div
            key={small}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-[0_0_0_1px_rgba(255,255,255,.03)] backdrop-blur transition hover:border-cyan-300/30"
          >
            <div className="text-2xl font-extrabold text-white">{big}</div>
            <div className="text-slate-300">{small}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
TSX

# ---------- components/home/Testimonials.tsx ----------
write components/home/Testimonials.tsx <<'TSX'
export default function Testimonials() {
  const items = [
    ["Ayşe K.", "Kazalı aracımı aynı gün değerinde aldılar, süreç çok hızlıydı."],
    ["Mert D.", "Motor arızalı aracım için adil teklif, ödeme anında yapıldı."],
    ["Selin T.", "Ücretsiz çekici + noter işlemleriyle uğraştırmadılar."],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Müşteri Yorumları</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map(([name, text]) => (
            <div
              key={name}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="absolute -top-4 left-6 h-10 w-10 rounded-full bg-cyan-500 text-white grid place-items-center text-lg shadow-lg">
                ★
              </div>
              <div className="pl-2">
                <div className="font-semibold text-slate-900">{name}</div>
                <p className="mt-2 text-slate-600">“{text}”</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/CoverageCities.tsx ----------
write components/home/CoverageCities.tsx <<'TSX'
import Link from "next/link";

export default function CoverageCities() {
  const cities = [
    ["İstanbul", "/istanbul", "İlçelerin tamamında yerinde ekspertiz + çekici."],
    ["Bursa", "/bursa", "Osmangazi, Nilüfer, Yıldırım ve tüm ilçeler."],
    ["Kocaeli", "/kocaeli", "İzmit, Gebze ve çevresi, aynı gün devir."],
  ];
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Hizmet Verdiğimiz Bölgeler</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map(([name, href, desc]) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:border-cyan-200"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-cyan-700 text-sm">
                📍 {name}
              </div>
              <p className="mt-3 text-slate-600">{desc}</p>
              <div className="mt-4 inline-flex items-center text-cyan-700 font-semibold">
                Detay <span className="ml-1 transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/FAQ.tsx ----------
write components/home/FAQ.tsx <<'TSX'
export default function FAQ() {
  const faqs = [
    ["Aracımı hangi durumda satmalıyım?", "Tamir masrafı araç değerinin %70’ini aşıyorsa veya ekonomik tamir mümkün değilse satmak mantıklıdır."],
    ["Fiyatı ne belirler?", "Marka-model, yıl, km, hasarın boyutu, şanzıman/kaporta durumu, piyasa."],
    ["Hangi belgeler gerekli?", "Ruhsat, kimlik; noter evraklarını süreçte yönlendiriyoruz."],
    ["Çekici ve ödeme?", "Ücretsiz çekici ile alır, anlaşma sonrası ödemeyi anında yaparız."],
  ];
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sıkça Sorulan Sorular</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm open:shadow-md transition"
            >
              <summary className="marker:hidden flex cursor-pointer list-none items-center justify-between">
                <span className="text-lg font-semibold text-slate-900">{q}</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm group-open:hidden">
                  +
                </span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm hidden group-open:inline">
                  −
                </span>
              </summary>
              <p className="mt-3 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

# ---------- components/home/CTA.tsx ----------
write components/home/CTA.tsx <<'TSX'
export default function CTA() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <section className="relative overflow-hidden bg-gradient-to-t from-slate-950 via-slate-900 to-slate-800">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(600px_300px_at_80%_30%,#67e8f9_0%,transparent_60%),radial-gradient(500px_220px_at_20%_70%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Aracınızı Hemen Değerlendirelim</h2>
        <p className="mt-2 text-lg text-slate-200">En uygun fiyat, aynı gün devir ve ödeme.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:+90${PHONE.replace(/\D/g, "")}`}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20"
          >
            📞 Hemen Ara
          </a>
          <a
            href={WA}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white transition shadow-lg"
            style={{ backgroundColor: "#25D366" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#128C7E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
          >
            💬 WhatsApp: Teklif Al
          </a>
        </div>
      </div>
    </section>
  );
}
TSX

echo "✅ Enhanced homepage components written."
