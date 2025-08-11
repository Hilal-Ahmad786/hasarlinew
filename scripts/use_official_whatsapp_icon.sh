#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# ---- Icon wrappers (keep your existing imports working) ----
write components/icons/WhatsApp.tsx <<'TSX'
import { FaWhatsapp } from "react-icons/fa";
export default function WhatsAppIcon({ className }: { className?: string }) {
  return <FaWhatsapp className={className} />;
}
TSX

write components/icons/Phone.tsx <<'TSX'
import { FaPhoneAlt } from "react-icons/fa";
export default function PhoneIcon({ className }: { className?: string }) {
  return <FaPhoneAlt className={className} />;
}
TSX

# ---- Header: real WhatsApp icon + brand color ----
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
        <Link href="/" className="flex items-center gap-2 font-extrabold text-slate-900 hover:opacity-90">
          <img src="/logo.svg" alt="Marmara PERT" className="h-7 w-7" />
          <span>Marmara PERT</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-slate-700 hover:text-slate-900">Anasayfa</Link>

          <details className="group relative">
            <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900">
              Hizmetler <span className="inline-block ml-1 transition group-open:rotate-180">▾</span>
            </summary>
            <div className="absolute left-0 mt-3 w-64 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
              {[
                ["Kazalı Araç", "/hizmetler/kazali-arac-alan"],
                ["Hasarlı Araç", "/hizmetler/hasarli-arac-alan"],
                ["Pert Araç", "/hizmetler/pert-arac-alan"],
                ["Motor Arızalı", "/hizmetler/motor-arali-arac-alan"],
              ].map(([t, h]) => (
                <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">{t}</Link>
              ))}
            </div>
          </details>

          <details className="group relative">
            <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900">
              Şehirler <span className="inline-block ml-1 transition group-open:rotate-180">▾</span>
            </summary>
            <div className="absolute left-0 mt-3 w-56 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
              {[
                ["İstanbul", "/istanbul"],
                ["Bursa", "/bursa"],
                ["Kocaeli", "/kocaeli"],
              ].map(([t, h]) => (
                <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">{t}</Link>
              ))}
            </div>
          </details>

          <Link href="/iletisim" className="text-slate-700 hover:text-slate-900">İletişim</Link>
        </nav>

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
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 font-semibold text-white shadow-lg bg-[#25D366] hover:bg-[#128C7E] transition"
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

# ---- Hero: use icon in button ----
write components/home/Hero.tsx <<'TSX'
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
TSX

# ---- Home CTA: real icon + brand color ----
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
          <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20">
            <PhoneIcon className="h-5 w-5" /> Hemen Ara
          </a>
          <a href={WA} className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-lg bg-[#25D366] hover:bg-[#128C7E] transition">
            <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp: Teklif Al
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

# ---- Footer: icon import + brand color ----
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
          <p className="mt-4 text-slate-400">Hasarlı, pert ve motor arızalı araçlarınız için hızlı, şeffaf ve güvenli alım.</p>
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
            ].map(([t,h])=>(
              <li key={h}><Link href={h} className="text-slate-400 hover:text-cyan-300">{t}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold">Şehirler</h3>
          <ul className="mt-4 space-y-2">
            {[
              ["İstanbul","/istanbul"],
              ["Bursa","/bursa"],
              ["Kocaeli","/kocaeli"],
            ].map(([t,h])=>(
              <li key={h}><Link href={h} className="text-slate-400 hover:text-cyan-300">{t}</Link></li>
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

# ---- Floating Actions: round, fixed, above footer ----
write components/FloatingActions.tsx <<'TSX'
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";

export default function FloatingActions() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  return (
    <>
      <a
        href={WA}
        aria-label="WhatsApp ile yaz"
        className="fixed bottom-6 left-4 z-[70] grid place-items-center h-14 w-14 rounded-full shadow-xl bg-[#25D366] hover:bg-[#128C7E] transition"
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
        <span className="sr-only">WhatsApp</span>
      </a>

      <a
        href={`tel:+90${PHONE.replace(/\D/g, "")}`}
        aria-label="Telefonla ara"
        className="fixed bottom-6 right-4 z-[70] grid place-items-center h-14 w-14 rounded-full bg-cyan-500 text-white shadow-xl hover:bg-cyan-400 transition"
      >
        <PhoneIcon className="h-7 w-7" />
        <span className="sr-only">Ara</span>
      </a>
    </>
  );
}
TSX

echo "✅ Switched to official WhatsApp icon via react-icons and updated buttons, CTA, footer, floating actions."
