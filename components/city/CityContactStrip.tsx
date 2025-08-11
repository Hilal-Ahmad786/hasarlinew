import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function CityContactStrip({ gradientFrom, gradientTo }:{gradientFrom:string; gradientTo:string}) {
  return (
    <section className={`py-10 text-white bg-gradient-to-br ${gradientFrom} ${gradientTo}`}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold">Hemen İletişime Geçin</h2>
        <p className="mt-2 text-white/90">Hasarlı / kazalı / pert / motor arızalı aracınız için hızlı teklif alın.</p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <a href="tel:+905369298606" className="rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold shadow hover:opacity-95 flex items-center gap-2">
            <FaPhoneAlt className="h-4 w-4" /> 0536 929 86 06
          </a>
          <a href="https://wa.me/905369298606" className="rounded-xl px-5 py-3 font-semibold text-white shadow hover:opacity-95 flex items-center gap-2" style={{backgroundColor:"#25D366"}}>
            <FaWhatsapp className="h-5 w-5" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
