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
