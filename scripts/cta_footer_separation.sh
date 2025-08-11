#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# --- Update CTA (distinct gradient + separator line) ---
write components/home/CTA.tsx <<'TSX'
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
TSX

# --- Footer: keep deep slate + add very light inset top edge ---
write components/Footer.tsx <<'TSX'
import Link from "next/link";
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";

export default function Footer() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <footer className="relative bg-slate-950 text-slate-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
      <div className="pointer-events-none absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="Marmara PERT" className="h-8 w-8" />
            <span className="text-white font-extrabold text-lg">Marmara PERT</span>
          </div>
          <p className="mt-4 text-slate-400">
            Hasarlı, pert ve motor arızalı araçlarınız için hızlı, şeffaf ve güvenli alım.
          </p>
          <div className="mt-4 flex gap-3">
            <a href={WA} aria-label="WhatsApp" className="rounded-full p-2 bg-[#25D366] hover:bg-[#128C7E] transition">
              <WhatsAppIcon className="h-5 w-5 text-white" />
            </a>
            <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} aria-label="Telefon" className="rounded-full p-2 bg-slate-800 text-white hover:bg-slate-700 transition">
              <PhoneIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold">Hizmetler</h3>
          <ul className="mt-4 space-y-2">
            {[
              ["Kazalı Araç", "/hizmetler/kazali-arac-alan"],
              ["Hasarlı Araç", "/hizmetler/hasarli-arac-alan"],
              ["Pert Araç", "/hizmetler/pert-arac-alan"],
              ["Motor Arızalı", "/hizmetler/motor-arali-arac-alan"],
            ].map(([t, h]) => (
              <li key={h}>
                <Link href={h} className="text-slate-400 hover:text-cyan-300">{t}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold">Şehirler</h3>
          <ul className="mt-4 space-y-2">
            {[
              ["İstanbul", "/istanbul"],
              ["Bursa", "/bursa"],
              ["Kocaeli", "/kocaeli"],
            ].map(([t, h]) => (
              <li key={h}>
                <Link href={h} className="text-slate-400 hover:text-cyan-300">{t}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold">İletişim</h3>
          <ul className="mt-4 space-y-2">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 text-slate-300" />
              <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="hover:text-cyan-300">{PHONE}</a>
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <a href={WA} className="hover:text-cyan-300">WhatsApp</a>
            </li>
            <li className="text-slate-400">7/24 Destek • Ücretsiz Çekici</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Marmara PERT. Tüm hakları saklıdır.</p>
          <div className="text-slate-500 text-sm">KVKK • Gizlilik • Kullanım Şartları</div>
        </div>
      </div>
    </footer>
  );
}
TSX

# --- Public assets to avoid 404s ---
write public/logo.svg <<'SVG'
<svg width="96" height="96" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#06b6d4"/>
      <stop offset="1" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect rx="20" ry="20" width="96" height="96" fill="#0b1220"/>
  <circle cx="48" cy="48" r="34" fill="url(#g)" opacity="0.15"/>
  <text x="50%" y="56%" text-anchor="middle" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" font-size="34" fill="#e6faff">MP</text>
</svg>
SVG

write public/site.webmanifest <<'JSON'
{
  "name": "Marmara PERT",
  "short_name": "MarmaraPERT",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0b1220",
  "theme_color": "#06b6d4",
  "icons": []
}
JSON

write public/hero-pattern.svg <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" preserveAspectRatio="none">
  <defs>
    <radialGradient id="r" cx="50%" cy="40%" r="60%">
      <stop offset="0" stop-color="#67e8f9" stop-opacity=".18"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="400" fill="url(#r)"/>
</svg>
SVG

echo "✅ CTA & Footer separated; assets added."
