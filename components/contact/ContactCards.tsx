import { FaWhatsapp, FaEnvelope, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import PhoneIcon from "../icons/Phone";

export default function ContactCards() {
  const PHONE = "+905369298606";
  const PHONE_HUMAN = "0536 929 86 06";
  const WA = "https://wa.me/905369298606";
  const EMAIL = "info@ornekfirma.com";

  const items = [
    {
      title: "Telefon",
      desc: PHONE_HUMAN,
      href: `tel:${PHONE}`,
      icon: <PhoneIcon className="h-5 w-5" />,
      pill: "Hemen Ara",
    },
    {
      title: "WhatsApp",
      desc: "7/24 Hızlı Yanıt",
      href: WA,
      icon: <FaWhatsapp className="h-5 w-5" />,
      pill: "Sohbet Başlat",
      className: "bg-[#25D366]/10 text-[#075E54]",
    },
    {
      title: "E-posta",
      desc: EMAIL,
      href: `mailto:${EMAIL}`,
      icon: <FaEnvelope className="h-5 w-5" />,
      pill: "Mail Gönder",
    },
    {
      title: "Çalışma Saatleri",
      desc: "Haftanın 7 günü • 09:00–22:00",
      icon: <FaClock className="h-5 w-5" />,
      pill: "Randevu Al",
      href: "#iletisim-formu",
    },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <a
              key={i}
              href={it.href}
              className={`group rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition bg-white ${it.className || ""}`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  {it.icon}
                </span>
                <div>
                  <p className="text-sm text-slate-500">{it.title}</p>
                  <p className="font-semibold text-slate-900">{it.desc}</p>
                </div>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-1 text-sm text-slate-700 group-hover:bg-slate-100">
                {it.pill}
              </span>
            </a>
          ))}
        </div>

        {/* Address / Map teaser */}
        <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-5">
          <div className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <FaMapMarkerAlt className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-slate-500">Merkez • Marmara Bölgesi</p>
              <p className="font-semibold text-slate-900">
                Gezici ekspertiz ile <span className="text-cyan-600">tüm Marmara’da</span> adresinizde hizmet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
