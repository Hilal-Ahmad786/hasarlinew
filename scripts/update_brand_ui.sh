#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# ========== Icons ==========
write components/icons/WhatsApp.tsx <<'TSX'
export default function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  // Simple Icons WhatsApp path, sized to 24x24, inherits currentColor
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M20.52 3.484a10.198 10.198 0 0 0-16.998 11.8L1.2 22.8l7.665-2.021a10.196 10.196 0 0 0 4.856 1.24h.004c5.64 0 10.215-4.574 10.215-10.215a10.136 10.136 0 0 0-3.42-7.32Zm-8.312 17.5h-.003a8.557 8.557 0 0 1-4.357-1.19l-.313-.186-4.55 1.202 1.213-4.43-.204-.323a8.566 8.566 0 1 1 15.87 4.927 8.49 8.49 0 0 1-7.656 4.999Zm4.695-6.338c-.257-.128-1.524-.753-1.763-.838-.236-.088-.407-.128-.58.128-.173.257-.666.838-.817 1.009-.15.173-.3.193-.557.064-.257-.128-1.084-.399-2.064-1.28-.763-.681-1.28-1.525-1.43-1.781-.15-.257-.016-.396.112-.524.115-.114.257-.3.385-.45.128-.15.171-.257.257-.429.086-.173.043-.322-.021-.451-.064-.128-.578-1.393-.792-1.908-.208-.5-.419-.432-.58-.44l-.494-.009c-.171 0-.45.064-.686.322-.236.257-.9.879-.9 2.138s.923 2.482 1.052 2.651c.128.171 1.81 2.761 4.386 3.873.613.265 1.092.424 1.465.543.615.196 1.175.169 1.617.103.493-.074 1.524-.62 1.739-1.217.214-.596.214-1.107.15-1.217-.064-.107-.236-.171-.493-.3Z"/>
    </svg>
  );
}
TSX

write components/icons/Phone.tsx <<'TSX'
export default function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  // Phone handset shape (Material-like), inherits currentColor
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.16 6.59 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.56 0 1.01.45 1.01 1.01v3.54c0 .56-.45 1.01-1.01 1.01C9.61 21.1 2.9 14.39 2.9 6.01c0-.56.45-1.01 1.01-1.01H7.45c.56 0 1.01.45 1.01 1.01 0 1.23.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.16 2.19Z"/>
    </svg>
  );
}
TSX

# ========== Header (WhatsApp brand button + dropdowns preserved) ==========
write components/Header.tsx <<'TSX'
import Link from "next/link";
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";

export default function Header() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-extrabold text-slate-900 hover:opacity-90">
          <img src="/logo.svg" alt="Marmara PERT" className="h-7 w-7" />
          <span>Marmara PERT</span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-slate-700 hover:text-slate-900">Anasayfa</Link>

          {/* Hizmetler */}
          <details className="group relative">
            <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900">
              Hizmetler
              <span className="inline-block ml-1 transition group-open:rotate-180">▾</span>
            </summary>
            <div className="absolute left-0 mt-3 w-64 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
              {[
                ["Kazalı Araç", "/hizmetler/kazali-arac-alan"],
                ["Hasarlı Araç", "/hizmetler/hasarli-arac-alan"],
                ["Pert Araç", "/hizmetler/pert-arac-alan"],
                ["Motor Arızalı", "/hizmetler/motor-arali-arac-alan"],
              ].map(([t, h]) => (
                <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">
                  {t}
                </Link>
              ))}
            </div>
          </details>

          {/* Şehirler */}
          <details className="group relative">
            <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900">
              Şehirler
              <span className="inline-block ml-1 transition group-open:rotate-180">▾</span>
            </summary>
            <div className="absolute left-0 mt-3 w-56 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
              {[
                ["İstanbul", "/istanbul"],
                ["Bursa", "/bursa"],
                ["Kocaeli", "/kocaeli"],
              ].map(([t, h]) => (
                <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">
                  {t}
                </Link>
              ))}
            </div>
          </details>

          <Link href="/iletisim" className="text-slate-700 hover:text-slate-900">İletişim</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:+90${PHONE.replace(/\D/g, "")}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-100 border border-slate-200"
            aria-label="Telefonla ara"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="font-semibold">{PHONE}</span>
          </a>

          <a
            href={WA}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 font-semibold text-white shadow-lg"
            style={{ backgroundColor: "#25D366" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#128C7E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
            aria-label="WhatsApp ile yaz"
          >
            <WhatsAppIcon className="h-5 w-5 text-white" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
TSX

# ========== Footer (dark, consistent, centered on mobile) ==========
write components/Footer.tsx <<'TSX'
import Link from "next/link";
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";

export default function Footer() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <footer className="bg-slate-950 text-slate-300">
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
            <a href={WA} aria-label="WhatsApp" className="rounded-full p-2" style={{backgroundColor:"#25D366"}}>
              <WhatsAppIcon className="h-5 w-5 text-white" />
            </a>
            <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} aria-label="Telefon" className="rounded-full p-2 bg-slate-800 text-white">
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

# ========== Floating Actions (rounded, fixed left & right) ==========
write components/FloatingActions.tsx <<'TSX'
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";

export default function FloatingActions() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <>
      {/* Left: WhatsApp */}
      <a
        href={WA}
        aria-label="WhatsApp ile yaz"
        className="fixed bottom-6 left-4 z-[60] grid place-items-center h-14 w-14 rounded-full shadow-xl"
        style={{ backgroundColor: "#25D366" }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#128C7E")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
        <span className="sr-only">WhatsApp</span>
      </a>

      {/* Right: Phone */}
      <a
        href={`tel:+90${PHONE.replace(/\D/g, "")}`}
        aria-label="Telefonla ara"
        className="fixed bottom-6 right-4 z-[60] grid place-items-center h-14 w-14 rounded-full bg-cyan-500 text-white shadow-xl hover:bg-cyan-400 transition"
      >
        <PhoneIcon className="h-7 w-7" />
        <span className="sr-only">Ara</span>
      </a>
    </>
  );
}
TSX

# ========== Home CTA (refreshed banner) ==========
write components/home/CTA.tsx <<'TSX'
import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";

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
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20"
          >
            <PhoneIcon className="h-5 w-5" />
            Hemen Ara
          </a>

          <a
            href={WA}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-lg"
            style={{ backgroundColor: "#25D366" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#128C7E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
          >
            <WhatsAppIcon className="h-5 w-5 text-white" />
            WhatsApp: Teklif Al
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-slate-300">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm backdrop-blur">Ücretsiz Çekici</span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm backdrop-blur">Yerinde Ekspertiz</span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm backdrop-blur">Hızlı Teklif</span>
        </div>
      </div>
    </section>
  );
}
TSX

echo "✅ UI updated: Header, Footer, FloatingActions, CTA, and WhatsApp brand icon."
