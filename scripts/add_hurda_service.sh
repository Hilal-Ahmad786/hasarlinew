#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# --- New page: /hizmetler/hurda-arac-alan ---
write pages/hizmetler/hurda-arac-alan/index.tsx <<'TSX'
import Head from "next/head";
import Layout from "../../../components/Layout";
import JSONLD from "../../../components/seo/JSONLD";
import ServiceHero from "../../../components/service/ServiceHero";
import ServiceHighlights from "../../../components/service/ServiceHighlights";
import ServiceIssueGrid from "../../../components/service/ServiceIssueGrid";
import ServicePricing from "../../../components/service/ServicePricing";
import ServiceDocs from "../../../components/service/ServiceDocs";
import ServiceCityCoverage from "../../../components/service/ServiceCityCoverage";
import ServiceCompare from "../../../components/service/ServiceCompare";
import ServiceTestimonialStrip from "../../../components/service/ServiceTestimonialStrip";
import ServiceProcess from "../../../components/service/ServiceProcess";
import ServiceFAQ from "../../../components/service/ServiceFAQ";
import ServiceCTA from "../../../components/service/ServiceCTA";

export default function HurdaArac() {
  const faq: [string, string][] = [
    ["Hurda araç nedir? Çekme belgeli ne demek?", "Trafikten çekilmiş/çekme belgeli veya onarım ekonomik olmayan (pert/hurda) araçlardır. Evrak durumuna göre alım yapılır."],
    ["Plaka/mtv/ceza borcu varsa alım olur mu?", "Evrak ve borç durumu birlikte kontrol edilir; mümkünse borçlar kapatılarak alım yapılır."],
    ["Yürümeyen/eksik parçalı hurda araç alıyor musunuz?", "Evet. Ücretsiz çekiciyle bulunduğu yerden teslim alıyoruz."],
  ];

  return (
    <Layout>
      <Head>
        <title>Hurda Araç Alan | Çekme Belgeli • İstanbul Bursa Kocaeli | Marmara PERT</title>
        <meta
          name="description"
          content="Hurda araç alan, çekme belgeli/trafikten çekilmiş, yürür/yürümez, eksik parçalı, pert-hurda araç alımı. İstanbul • Bursa • Kocaeli. Ücretsiz çekici, aynı gün devir."
        />
        <link rel="canonical" href="https://yoursite.com/hizmetler/hurda-arac-alan" />
      </Head>

      <JSONLD
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Hurda Araç Alan",
          provider: { "@type": "LocalBusiness", name: "Marmara PERT" },
          areaServed: ["İstanbul", "Bursa", "Kocaeli"],
          description:
            "Hurda araç alımı: çekme belgeli, trafikten çekilmiş, yürür/yürümez ve eksik parçalı araçlarda ücretsiz çekici ve aynı gün devir.",
        }}
      />

      <ServiceHero
        title="Hurda Araç Alan"
        subtitle="Çekme belgeli • trafikten çekilmiş • yürür/yürümez hurda araçlarda profesyonel alım"
        tags={["İstanbul hurda araç alan", "Bursa hurda araç alan", "Kocaeli hurda araç alan"]}
      />

      <ServiceHighlights
        items={[
          { icon: "📑", title: "Hızlı Evrak Kontrolü", desc: "Çekme belgesi, ruhsat, şasi/motor bilgileri hızlıca kontrol edilir." },
          { icon: "🚚", title: "Ücretsiz Çekici", desc: "Yürümeyen, servis/otoparkta bekleyen araçlar için ücretsiz çekici." },
          { icon: "💸", title: "Gerçekçi Fiyat", desc: "Parça değeri + metal geri dönüşümü + piyasa talebi ile adil teklif." },
        ]}
      />

      <ServiceIssueGrid
        title="Aldığımız Hurda Araç Türleri"
        items={[
          { h: "Çekme Belgeli / Trafikten Çekilmiş", points: ["Evraklı", "Eksik evraklı (duruma göre)", "Uzun süre yatmış"] },
          { h: "Ağır Hasarlı / Pert-Hurda", points: ["Şasi iskelet sorunu", "Airbag/kemer açılmış", "Çoklu panel hasarı"] },
          { h: "Eksik Parçalı", points: ["Motor/şanzıman sökük", "Elektronik/koltuk/kaporta eksik", "Hırsızlık sonrası bulunmuş"] },
          { h: "Yürümeyen", points: ["Marş almıyor", "Büyük mekanik arıza", "Elektrik tesisatı sorunu"] },
          { h: "Su/Sele veya Yangın", points: ["ECU/tesisat arızası", "İç mekan zarar görmüş", "Kısmi/yerel yangın"] },
          { h: "Filodan/Ticariden", points: ["Filo dönüşü hurda", "Ticaride yüksek km", "Rent a car hurda"] },
        ]}
      />

      <ServicePricing
        items={[
          "Belgelerin durumu (çekme belgesi, tescil/ruhsat)",
          "Eksik parçalar ve kalem bazlı parça değeri",
          "Şasi/motor durumu ve metal geri dönüşüm değeri",
          "Araç yaşı, km, marka/model",
          "Çalışır/yürümez durumu ve taşıma koşulları",
        ]}
      />

      <ServiceDocs
        title="Hurda Araç Alımı için Gerekli Belgeler"
        items={[
          "Ruhsat veya çekme belgesi (varsa)",
          "Kimlik (şahıs) / imza sirküleri (şirket)",
          "Anahtar(lar) (varsa)",
          "Varsa mevcut servis/ekspertiz evrakları",
        ]}
        note="Evrak eksikse durum değerlendirilir; mümkün olan senaryolarda süreç birlikte tamamlanır."
      />

      <ServiceCityCoverage
        title="Marmara Bölgesi Hurda Araç Alımı"
        cities={[
          { name: "İstanbul", url: "/istanbul", bullets: ["Tüm ilçeler", "Yerinde inceleme", "Aynı gün devir"] },
          { name: "Bursa", url: "/bursa", bullets: ["Merkez & ilçeler", "Ücretsiz çekici", "Hızlı teklif"] },
          { name: "Kocaeli", url: "/kocaeli", bullets: ["İzmit • Gebze • Kartepe", "Servis/otopark teslim", "Nakit/EFT"] },
        ]}
      />

      <ServiceCompare
        leftTitle="Hurdacıya Bireysel Satış"
        rightTitle="Marmara PERT ile Satış"
        rows={[
          { label: "Değerleme", left: "Kilosuna/malezyona göre", right: "Parça + metal + piyasa talebi" },
          { label: "Çekici", left: "Genelde ücretli", right: "Ücretsiz" },
          { label: "Evrak", left: "Belirsiz süreç", right: "Çekme belgesi/ruhsat kontrolü ile net" },
          { label: "Ödeme", left: "Pazarlık/ertelemeli", right: "Anında Nakit/EFT" },
        ]}
      />

      <ServiceTestimonialStrip
        items={[
          { name: "Gökhan İ.", city: "İstanbul", text: "Çekme belgeli aracı aynı gün devredip ödemeyi aldım." },
          { name: "Melisa U.", city: "Bursa", text: "Eksik parçalı hurda aracı ücretsiz çekiciyle aldılar." },
          { name: "Tolga R.", city: "Kocaeli", text: "Uzun süredir yatan araca net fiyat verdiler." },
        ]}
      />

      <ServiceProcess
        steps={[
          ["Randevu/Evrak", "Çekme belgesi/ruhsat ve durum bilgisi alınır."],
          ["Yerinde İnceleme", "Eksik parça/hasar kontrolü yapılır."],
          ["Teklif & Ödeme", "Adil teklif sonrası anında Nakit/EFT."],
          ["Devir & Teslim", "Noter/çekme kayıtlarına göre aynı gün işlem."],
        ]}
      />

      <ServiceFAQ faqs={faq} />
      <ServiceCTA />
    </Layout>
  );
}
TSX

# --- Update Header: add Hurda Araç into Hizmetler (desktop + mobile) ---
write components/Header.tsx <<'TSX'
import { useEffect, useState } from "react";
import Link from "next/link";
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

export default function Header() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";

  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);

  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = original; };
    }
  }, [open]);

  const services = [
    ["Kazalı Araç", "/hizmetler/kazali-arac-alan"],
    ["Hasarlı Araç", "/hizmetler/hasarli-arac-alan"],
    ["Pert Araç", "/hizmetler/pert-arac-alan"],
    ["Motor Arızalı", "/hizmetler/motor-arali-arac-alan"],
    ["Hurda Araç", "/hizmetler/hurda-arac-alan"],
  ] as const;

  const cities = [
    ["İstanbul", "/istanbul"],
    ["Bursa", "/bursa"],
    ["Kocaeli", "/kocaeli"],
  ] as const;

  const NavDesktop = () => (
    <nav className="hidden md:flex items-center gap-6">
      <Link href="/" className="text-slate-700 hover:text-slate-900">Anasayfa</Link>

      <details className="group relative">
        <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900 flex items-center">
          Hizmetler <span className="ml-1 transition group-open:rotate-180">▾</span>
        </summary>
        <div className="absolute left-0 mt-3 w-64 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
          {services.map(([t, h]) => (
            <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">{t}</Link>
          ))}
        </div>
      </details>

      <details className="group relative">
        <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900 flex items-center">
          Şehirler <span className="ml-1 transition group-open:rotate-180">▾</span>
        </summary>
        <div className="absolute left-0 mt-3 w-56 rounded-xl border border-slate-200 bg-white shadow-lg p-2">
          {cities.map(([t, h]) => (
            <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">{t}</Link>
          ))}
        </div>
      </details>

      <Link href="/iletisim" className="text-slate-700 hover:text-slate-900">İletişim</Link>
    </nav>
  );

  const Actions = () => (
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
  );

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-slate-900 hover:opacity-90">
            <img src="/logo.svg" alt="Marmara PERT" className="h-7 w-7" />
            <span>Marmara PERT</span>
          </Link>

          <NavDesktop />

          <div className="hidden md:block">
            <Actions />
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Menüyü aç"
            onClick={() => setOpen(true)}
          >
            <FaBars className="h-5 w-5" />
          </button>
        </div>
      </header>

      {open && <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}

      <div className={`fixed top-0 left-0 right-0 z-50 md:hidden transform transition-transform duration-200 ${open ? "translate-y-0" : "-translate-y-full"}`} role="dialog" aria-modal="true">
        <div className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-slate-900">
            <img src="/logo.svg" alt="Marmara PERT" className="h-7 w-7" />
            <span>Marmara PERT</span>
          </Link>
          <button className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100" aria-label="Menüyü kapat" onClick={() => setOpen(false)}>
            <FaTimes className="h-5 w-5" />
          </button>
        </div>

        <div className="bg-white border-b border-slate-200 px-4 pb-6">
          <div className="pt-3 flex flex-col gap-1">
            <Link href="/" className="rounded-lg px-3 py-3 text-slate-700 hover:bg-slate-50" onClick={() => setOpen(false)}>Anasayfa</Link>

            <button className="w-full rounded-lg px-3 py-3 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between" onClick={() => setServicesOpen(v => !v)} aria-expanded={servicesOpen}>
              <span>Hizmetler</span>
              <FaChevronDown className={`h-4 w-4 transition ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="ml-2 pl-3 border-l border-slate-200">
                {services.map(([t, h]) => (
                  <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setOpen(false)}>
                    {t}
                  </Link>
                ))}
              </div>
            )}

            <button className="mt-1 w-full rounded-lg px-3 py-3 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between" onClick={() => setCitiesOpen(v => !v)} aria-expanded={citiesOpen}>
              <span>Şehirler</span>
              <FaChevronDown className={`h-4 w-4 transition ${citiesOpen ? "rotate-180" : ""}`} />
            </button>
            {citiesOpen && (
              <div className="ml-2 pl-3 border-l border-slate-200">
                {cities.map(([t, h]) => (
                  <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setOpen(false)}>
                    {t}
                  </Link>
                ))}
              </div>
            )}

            <Link href="/iletisim" className="mt-1 rounded-lg px-3 py-3 text-slate-700 hover:bg-slate-50" onClick={() => setOpen(false)}>İletişim</Link>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-slate-900 font-semibold bg-cyan-400 hover:bg-cyan-300" onClick={() => setOpen(false)}>
              <PhoneIcon className="h-5 w-5" /> {PHONE}
            </a>
            <a href={WA} className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-white bg-[#25D366] hover:bg-[#128C7E]" onClick={() => setOpen(false)}>
              <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
TSX

# --- Update Footer: add Hurda Araç link under Hizmetler ---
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
          <p className="mt-4 text-slate-400">Hasarlı, pert, motor arızalı ve hurda araçlarınız için hızlı, şeffaf ve güvenli alım.</p>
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
              ["Hurda Araç", "/hizmetler/hurda-arac-alan"],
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

echo "✅ Added Hurda Araç page and updated Header/Footer menus."
