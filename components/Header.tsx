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

  // lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = original; };
    }
  }, [open]);

  const NavDesktop = () => (
    <nav className="hidden md:flex items-center gap-6">
      <Link href="/" className="text-slate-700 hover:text-slate-900">Anasayfa</Link>

      {/* Hizmetler */}
      <details className="group relative">
        <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900 flex items-center">
          Hizmetler <span className="ml-1 transition group-open:rotate-180">▾</span>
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
        <summary className="cursor-pointer list-none text-slate-700 hover:text-slate-900 flex items-center">
          Şehirler <span className="ml-1 transition group-open:rotate-180">▾</span>
        </summary>
        <div className="absolute left-0 mt-3 w-[560px] max-h-[70vh] overflow-auto rounded-xl border border-slate-200 bg-white shadow-lg p-3 grid grid-cols-2">
          {[

    ["İstanbul","/istanbul"],
    ["Bursa","/bursa"],
    ["Kocaeli","/kocaeli"],
    ["Sakarya","/sakarya"],
    ["Yalova","/yalova"],
    ["Balıkesir","/balikesir"],
    ["Çanakkale","/canakkale"],
    ["Tekirdağ","/tekirdag"],
    ["Edirne","/edirne"],
    ["Kırklareli","/kirklareli"],
    ["Bilecik","/bilecik"],
  
  
          ].map(([t, h]) => (
            <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900">
              {t}
            </Link>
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
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-extrabold text-slate-900 hover:opacity-90">
            <img src="/logo.svg" alt="Marmara PERT" className="h-7 w-7" />
            <span>Marmara Hasarlı</span>
          </Link>

          {/* Desktop Nav */}
          <NavDesktop />

          {/* Desktop actions */}
          <div className="hidden md:block">
            <Actions />
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Menüyü aç"
            onClick={() => setOpen(true)}
          >
            <FaBars className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sheet */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 md:hidden transform transition-transform duration-200 ${open ? "translate-y-0" : "-translate-y-full"}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Shell bar with close */}
        <div className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-slate-900">
            <img src="/logo.svg" alt="Marmara PERT" className="h-7 w-7" />
            <span>Marmara Hasarlı</span>
          </Link>
          <button
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Menüyü kapat"
            onClick={() => setOpen(false)}
          >
            <FaTimes className="h-5 w-5" />
          </button>
        </div>

        {/* Panel */}
        <div className="bg-white border-b border-slate-200 px-4 pb-6">
          <div className="pt-3 flex flex-col gap-1">
            <Link
              href="/"
              className="rounded-lg px-3 py-3 text-slate-700 hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              Anasayfa
            </Link>

            {/* Hizmetler (collapsible) */}
            <button
              className="w-full rounded-lg px-3 py-3 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
            >
              <span>Hizmetler</span>
              <FaChevronDown className={`h-4 w-4 transition ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="ml-2 pl-3 border-l border-slate-200">
                {[
                  ["Kazalı Araç", "/hizmetler/kazali-arac-alan"],
                  ["Hasarlı Araç", "/hizmetler/hasarli-arac-alan"],
                  ["Pert Araç", "/hizmetler/pert-arac-alan"],
                  ["Motor Arızalı", "/hizmetler/motor-arali-arac-alan"],
                ].map(([t, h]) => (
                  <Link
                    key={h}
                    href={h}
                    className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    {t}
                  </Link>
                ))}
              </div>
            )}

            {/* Şehirler (collapsible) */}
            <button
              className="mt-1 w-full rounded-lg px-3 py-3 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between"
              onClick={() => setCitiesOpen((v) => !v)}
              aria-expanded={citiesOpen}
            >
              <span>Şehirler</span>
              <FaChevronDown className={`h-4 w-4 transition ${citiesOpen ? "rotate-180" : ""}`} />
            </button>
            {citiesOpen && (
              <div className="ml-2 pl-3 border-l border-slate-200">
                {[
                  ["İstanbul", "/istanbul"],
                  ["Bursa", "/bursa"],
                  ["Kocaeli", "/kocaeli"],
                  ["Sakarya", "/sakarya"],
                  ["Yalova", "/yalova"],
                  ["Balıkesir", "/balikesir"],
                  ["Çanakkale", "/canakkale"],
                  ["Tekirdağ", "/tekirdag"],
                  ["Edirne", "/edirne"],
                  ["Kırklareli", "/kirklareli"],
                  ["Bilecik", "/bilecik"],
                ].map(([t, h]) => (
                  <Link
                    key={h}
                    href={h}
                    className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50"
                    onClick={() => setOpen(false)}
                  >
                    {t}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/iletisim"
              className="mt-1 rounded-lg px-3 py-3 text-slate-700 hover:bg-slate-50"
              onClick={() => setOpen(false)}
            >
              İletişim
            </Link>
          </div>

          {/* Actions */}
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`tel:+90${PHONE.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-slate-900 font-semibold bg-cyan-400 hover:bg-cyan-300"
              onClick={() => setOpen(false)}
            >
              <PhoneIcon className="h-5 w-5" />
              {PHONE}
            </a>
            <a
              href={WA}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-white bg-[#25D366] hover:bg-[#128C7E]"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon className="h-5 w-5 text-white" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
