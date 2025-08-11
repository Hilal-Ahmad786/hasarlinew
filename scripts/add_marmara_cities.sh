#!/usr/bin/env bash
set -euo pipefail
write(){ mkdir -p "$(dirname "$1")"; cat > "$1"; }

# ---------- Shared City Components ----------
write components/city/CityHero.tsx <<'TSX'
import WhatsAppIcon from "../icons/WhatsApp";
import PhoneIcon from "../icons/Phone";

export default function CityHero({
  city,
  title = "Hasarlı, Kazalı, Pert ve Motor Arızalı Araç Alan",
  intro = "",
  tags = [],
}: {
  city: string;
  title?: string;
  intro?: string;
  tags?: string[];
}) {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(700px_300px_at_15%_20%,#67e8f9_0%,transparent_60%),radial-gradient(600px_260px_at_85%_15%,#22d3ee_0%,transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">{city} {title}</h1>
        {intro && <p className="mt-3 text-lg text-slate-200">{intro}</p>}
        {!!tags.length && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {tags.map((t) => (
              <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">{t}</span>
            ))}
          </div>
        )}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition shadow-lg shadow-cyan-500/20">
            <PhoneIcon className="h-5 w-5" /> Uzmanı Ara
          </a>
          <a href={WA} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white bg-[#25D366] hover:bg-[#128C7E] transition shadow-lg">
            <WhatsAppIcon className="h-5 w-5 text-white" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
TSX

write components/city/CityHighlights.tsx <<'TSX'
export default function CityHighlights({ items }: { items: { icon?: string; title: string; desc: string }[] }) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl">{it.icon ?? "⭐"}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{it.title}</h3>
              <p className="mt-1 text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/city/CityNeighborhoods.tsx <<'TSX'
export default function CityNeighborhoods({
  city,
  groups,
}: {
  city: string;
  groups: { title: string; items: string[] }[];
}) {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">{city} İlçeleri & Bölgeleri</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{g.title}</h3>
              <ul className="mt-3 columns-2 gap-4 text-slate-600">
                {g.items.map((i) => <li key={i} className="py-1">• {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
TSX

write components/city/CityFAQ.tsx <<'TSX'
export default function CityFAQ({ faqs }: { faqs: [string, string][] }) {
  return (
    <section className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center">Sıkça Sorulan Sorular</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm open:shadow-md transition">
              <summary className="marker:hidden flex cursor-pointer list-none items-center justify-between">
                <span className="text-lg font-semibold text-slate-900">{q}</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm group-open:hidden">+</span>
                <span className="ml-4 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 text-sm hidden group-open:inline">−</span>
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

write components/city/CityCTA.tsx <<'TSX'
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
TSX

write components/seo/JSONLD.tsx <<'TSX'
import Head from "next/head";
export default function JSONLD({ data }: { data: Record<string, any> }) {
  return (
    <Head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </Head>
  );
}
TSX

# ---------- City Page Factory ----------
city_page(){ # $1=route (istanbul)  $2=City Name  $3=keywords line
cat <<TSX
import Head from "next/head";
import Layout from "../components/Layout";
import JSONLD from "../components/seo/JSONLD";
import CityHero from "../components/city/CityHero";
import CityHighlights from "../components/city/CityHighlights";
import CityNeighborhoods from "../components/city/CityNeighborhoods";
import CityFAQ from "../components/city/CityFAQ";
import CityCTA from "../components/city/CityCTA";

export default function ${2}Page() {
  const city = "${2}";
  const faqs: [string,string][] = [
    ["${2}’da hasarlı/kazalı araç alımı nasıl işliyor?", "Yerinde ekspertiz ile hızlı değerleme yapıp aynı gün noter devri ve ödeme sağlıyoruz."],
    ["Çekici ücreti var mı?", "Hayır. ${2} genelinde çekici ücretsizdir."],
    ["Çalışmayan araç olur mu?", "Evet, yürümeyen araçları da çekici ile alıyoruz."],
  ];

  return (
    <Layout>
      <Head>
        <title>${2} Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content="${3}" />
        <link rel="canonical" href="https://yoursite.com/${1}" />
      </Head>

      <JSONLD data={{
        "@context":"https://schema.org",
        "@type":"LocalBusiness",
        "name":"Marmara PERT - ${2}",
        "areaServed":"${2}",
        "description":"${3}"
      }} />

      <CityHero
        city={city}
        intro="${3}"
        tags={["${2} hasarlı araç alan","${2.toLowerCase()} kazalı araç alımı","${2.toLowerCase()} pert / motor arızalı araç"]}
      />

      <CityHighlights
        items={[
          {icon:"⚡", title:"Hızlı Teklif", desc:"30 dk içinde adil fiyat"},
          {icon:"🧾", title:"Aynı Gün Devir", desc:"Noter + sözleşme + güvenli ödeme"},
          {icon:"🚚", title:"Ücretsiz Çekici", desc:"Yürümeyen araçlarda dahi çekici bizden"},
        ]}
      />

      <CityNeighborhoods
        city={city}
        groups={NEIGHBOR_GROUPS}
      />

      <CityFAQ faqs={faqs} />
      <CityCTA city={city} />
    </Layout>
  );
}

// ---- Neighborhoods per city (basic lists; edit freely) ----
const NEIGHBOR_GROUPS = [
  { title: "Merkez & Yakın Çevre", items: PLACEHOLDER_A },
  { title: "Öne Çıkan Bölgeler", items: PLACEHOLDER_B },
  { title: "Diğer İlçeler", items: PLACEHOLDER_C },
];
TSX
}

# ---------- Cities data ----------
# For each city, we will write page with its own lists
make_city(){
  route="$1"; name="$2"; desc="$3"; a="$4"; b="$5"; c="$6"
  file="pages/${route}.tsx"
  mkdir -p pages
  {
    city_page "$route" "$name" "$desc"
    echo "const PLACEHOLDER_A = $a;"
    echo "const PLACEHOLDER_B = $b;"
    echo "const PLACEHOLDER_C = $c;"
  } > "$file"
  echo "✓ Wrote $file"
}

# Istanbul
make_city "istanbul" "İstanbul" \
"İstanbul hasarlı araç alan, kazalı araç alımı, pert ve motor arızalı araçlarda ücretsiz çekici ve aynı gün devir." \
'["Beşiktaş","Şişli","Beyoğlu","Kadıköy","Üsküdar","Fatih","Bakırköy"]' \
'["Kağıthane","Sarıyer","Ataşehir","Bahçelievler","Bağcılar","Esenler"]' \
'["Pendik","Kartal","Tuzla","Maltepe","Ümraniye","Sancaktepe","Avcılar","Beylikdüzü","Esenyurt"]'

# Bursa
make_city "bursa" "Bursa" \
"Bursa hasarlı araç alan, kazalı/pert araç alımı; Osmangazi, Nilüfer, Yıldırım genelinde yerinde ekspertiz." \
'["Osmangazi","Nilüfer","Yıldırım"]' \
'["Gürsu","Kestel","Mudanya","Karacabey"]' \
'["İnegöl","Gemlik","Mustafakemalpaşa","Orhangazi","Yenişehir"]'

# Kocaeli
make_city "kocaeli" "Kocaeli" \
"Kocaeli hasarlı araç alan: İzmit, Gebze, Kartepe, Derince’de aynı gün devir ve ücretsiz çekici." \
'["İzmit","Gebze","Derince"]' \
'["Kartepe","Başiskele","Gölcük"]' \
'["Körfez","Kandıra","Dilovası","Çayırova","Darıca"]'

# Sakarya
make_city "sakarya" "Sakarya" \
"Sakarya hasarlı araç alan, Adapazarı • Serdivan • Erenler’de hızlı teklif ve noter devri." \
'["Adapazarı","Serdivan","Erenler"]' \
'["Arifiye","Sapanca","Akyazı"]' \
'["Hendek","Karasu","Pamukova","Ferizli","Kocaali"]'

# Yalova
make_city "yalova" "Yalova" \
"Yalova hasarlı/kazalı araç alımı, merkez ve ilçelerde ücretsiz çekici ile profesyonel süreç." \
'["Merkez","Çiftlikköy","Altınova"]' \
'["Termal","Armutlu"]' \
'["Çınarcık","Subaşı","Taşköprü"]'

# Balıkesir
make_city "balikesir" "Balıkesir" \
"Balıkesir hasarlı araç alan; Karesi, Altıeylül, Bandırma’da yerinde ekspertiz ve anında ödeme." \
'["Karesi","Altıeylül","Bandırma"]' \
'["Edremit","Ayvalık","Burhaniye"]' \
'["Gönen","Susurluk","Erdek","Sındırgı"]'

# Çanakkale
make_city "canakkale" "Çanakkale" \
"Çanakkale kazalı/hasarlı araç alımı; merkez, Biga, Çan bölgelerinde hızlı teklif." \
'["Merkez","Biga","Çan"]' \
'["Gelibolu","Ezine","Bayramiç"]' \
'["Ayvacık","Lapseki","Yenice"]'

# Tekirdağ
make_city "tekirdag" "Tekirdağ" \
"Tekirdağ hasarlı araç alan; Süleymanpaşa, Çorlu, Çerkezköy odaklı profesyonel alım." \
'["Süleymanpaşa","Çorlu","Çerkezköy"]' \
'["Kapaklı","Ergene","Saray"]' \
'["Hayrabolu","Malkara","Muratlı","Şarköy"]'

# Edirne
make_city "edirne" "Edirne" \
"Edirne hasarlı/kazalı araç alımı; Merkez, Keşan, Uzunköprü’de ücretsiz çekici." \
'["Merkez","Keşan","Uzunköprü"]' \
'["Havsa","İpsala","Meriç"]' \
'["Lalapaşa","Süloğlu","Enez"]'

# Kırklareli
make_city "kirklareli" "Kırklareli" \
"Kırklareli hasarlı/pert araç alımı; Lüleburgaz, Babaeski ve Merkez’de hızlı değerleme." \
'["Lüleburgaz","Babaeski","Merkez"]' \
'["Vize","Pınarhisar"]' \
'["Demirköy","Kofçaz","Pehlivanköy"]'

# Bilecik
make_city "bilecik" "Bilecik" \
"Bilecik hasarlı/kazalı araç alan; Merkez, Bozüyük, Osmaneli bölgelerinde yerinde ekspertiz." \
'["Merkez","Bozüyük","Osmaneli"]' \
'["Söğüt","Gölpazarı"]' \
'["Pazaryeri","Yenipazar","İnhisar"]'

# ---------- Update Header & Footer city menus ----------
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
    ["İstanbul","/istanbul"], ["Bursa","/bursa"], ["Kocaeli","/kocaeli"],
    ["Sakarya","/sakarya"], ["Yalova","/yalova"], ["Balıkesir","/balikesir"],
    ["Çanakkale","/canakkale"], ["Tekirdağ","/tekirdag"], ["Edirne","/edirne"],
    ["Kırklareli","/kirklareli"], ["Bilecik","/bilecik"],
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
        <div className="absolute left-0 mt-3 w-[520px] rounded-xl border border-slate-200 bg-white shadow-lg p-3">
          <div className="grid grid-cols-2 gap-1">
            {cities.map(([t, h]) => (
              <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-slate-900">{t}</Link>
            ))}
          </div>
        </div>
      </details>

      <Link href="/iletisim" className="text-slate-700 hover:text-slate-900">İletişim</Link>
    </nav>
  );

  const Actions = () => (
    <div className="flex items-center gap-2">
      <a href={`tel:+90${PHONE.replace(/\D/g, "")}`} className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-100 border border-slate-200" aria-label="Telefonla ara">
        <PhoneIcon className="h-4 w-4" />
        <span className="font-semibold">{PHONE}</span>
      </a>
      <a href={WA} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 font-semibold text-white shadow-lg bg-[#25D366] hover:bg-[#128C7E] transition" aria-label="WhatsApp ile yaz">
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
          <div className="hidden md:block"><Actions /></div>
          <button className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100" aria-label="Menüyü aç" onClick={() => setOpen(true)}>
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
              <span>Hizmetler</span><FaChevronDown className={`h-4 w-4 transition ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="ml-2 pl-3 border-l border-slate-200">
                {services.map(([t, h]) => (
                  <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setOpen(false)}>{t}</Link>
                ))}
              </div>
            )}

            <button className="mt-1 w-full rounded-lg px-3 py-3 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between" onClick={() => setCitiesOpen(v => !v)} aria-expanded={citiesOpen}>
              <span>Şehirler</span><FaChevronDown className={`h-4 w-4 transition ${citiesOpen ? "rotate-180" : ""}`} />
            </button>
            {citiesOpen && (
              <div className="ml-2 pl-3 border-l border-slate-200">
                {cities.map(([t, h]) => (
                  <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setOpen(false)}>{t}</Link>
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

write components/Footer.tsx <<'TSX'
import Link from "next/link";
import WhatsAppIcon from "./icons/WhatsApp";
import PhoneIcon from "./icons/Phone";

export default function Footer() {
  const PHONE = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";
  const cities = [
    ["İstanbul","/istanbul"], ["Bursa","/bursa"], ["Kocaeli","/kocaeli"],
    ["Sakarya","/sakarya"], ["Yalova","/yalova"], ["Balıkesir","/balikesir"],
    ["Çanakkale","/canakkale"], ["Tekirdağ","/tekirdag"], ["Edirne","/edirne"],
    ["Kırklareli","/kirklareli"], ["Bilecik","/bilecik"],
  ] as const;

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
          <ul className="mt-4 columns-2 gap-6 space-y-1">
            {cities.map(([t,h])=>(
              <li key={h} className="break-inside-avoid"><Link href={h} className="text-slate-400 hover:text-cyan-300">{t}</Link></li>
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

# ---------- Update Hizmetler pages: list all cities in coverage blocks ----------
update_coverage(){
  page="$1"
  # Replace the ServiceCityCoverage cities array with full Marmara list
  perl -0777 -pe '
    s/ServiceCityCoverage\s*\([\s\S]*?cities=\[\s*[\s\S]*?\]\s*\)/ServiceCityCoverage
        title="Marmara Bölgesi Hizmeti"
        cities={[
          { name: "İstanbul", url: "\/istanbul", bullets: ["Tüm ilçeler","Yerinde ekspertiz","Aynı gün devir"] },
          { name: "Bursa", url: "\/bursa", bullets: ["Osmangazi • Nilüfer • Yıldırım","Ücretsiz çekici","Hızlı teklif"] },
          { name: "Kocaeli", url: "\/kocaeli", bullets: ["İzmit • Gebze • Kartepe","Servis\/otopark teslim","Nakit ödeme"] },
          { name: "Sakarya", url: "\/sakarya", bullets: ["Adapazarı • Serdivan","Yerinde ekspertiz","Aynı gün devir"] },
          { name: "Yalova", url: "\/yalova", bullets: ["Merkez • Çiftlikköy","Ücretsiz çekici","Hızlı teklif"] },
          { name: "Balıkesir", url: "\/balikesir", bullets: ["Karesi • Altıeylül","Çekici desteği","Anında ödeme"] },
          { name: "Çanakkale", url: "\/canakkale", bullets: ["Merkez • Biga","Yerinde inceleme","Aynı gün"] },
          { name: "Tekirdağ", url: "\/tekirdag", bullets: ["Süleymanpaşa • Çorlu","Ücretsiz çekici","Hızlı değerleme"] },
          { name: "Edirne", url: "\/edirne", bullets: ["Merkez • Keşan","Yerinde ekspertiz","Aynı gün devir"] },
          { name: "Kırklareli", url: "\/kirklareli", bullets: ["Lüleburgaz • Babaeski","Ücretsiz çekici","Şeffaf fiyat"] },
          { name: "Bilecik", url: "\/bilecik", bullets: ["Merkez • Bozüyük","Yerinde inceleme","Hızlı ödeme"] },
        ]} /gms
  ' -i "$page"
  echo "✓ Updated coverage in $page"
}
update_coverage "pages/hizmetler/kazali-arac-alan/index.tsx" || true
update_coverage "pages/hizmetler/hasarli-arac-alan/index.tsx" || true
update_coverage "pages/hizmetler/pert-arac-alan/index.tsx" || true
update_coverage "pages/hizmetler/motor-arali-arac-alan/index.tsx" || true
update_coverage "pages/hizmetler/hurda-arac-alan/index.tsx" || true

echo "✅ All Marmara city pages created, menus expanded, and hizmetler coverage updated."
