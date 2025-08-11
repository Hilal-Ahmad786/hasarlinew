import { useState } from "react";

type Payload = {
  name: string;
  phone: string;
  city?: string;
  message?: string;
  consent: boolean;
};

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOk(null); setErr(null);
    const form = e.currentTarget;
    const data: Payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      city: (form.elements.namedItem("city") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      consent: (form.elements.namedItem("consent") as HTMLInputElement).checked,
    };
    if (!data.name || !data.phone || !data.consent) {
      setErr("Lütfen ad, telefon ve KVKK onayını doldurun.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("İletim sırasında bir sorun oluştu.");
      setOk("Talebiniz alındı. En kısa sürede dönüş yapacağız.");
      form.reset();
    } catch (e:any) {
      setErr(e.message || "Beklenmeyen bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="iletisim-formu" className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">İletişim Formu</h2>
            <p className="mt-3 text-slate-600">
              Araç bilgilerinizi iletin, <strong>30–60 dakika</strong> içinde teklif oluşturalım.
            </p>
            <ul className="mt-5 space-y-2 text-slate-700">
              <li>• Ücretsiz ekspertiz ve çekici</li>
              <li>• Aynı gün noter devri</li>
              <li>• Anında nakit/EFT ödeme</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 md:p-8 shadow-sm border border-slate-200">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">Ad Soyad *</label>
                <input name="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Telefon *</label>
                <input name="phone" required inputMode="tel" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Şehir</label>
                <input name="city" placeholder="İstanbul, Bursa, Kocaeli..." className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Araç / Mesaj</label>
                <textarea name="message" rows={4} placeholder="Marka, model, yıl, km, hasar / arıza..." className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"></textarea>
              </div>
              <div className="md:col-span-2">
                <label className="inline-flex items-start gap-2 text-sm text-slate-600">
                  <input name="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300" />
                  KVKK kapsamında bilgilerimin teklif amacıyla işlenmesini kabul ediyorum. (*)
                </label>
              </div>
            </div>

            {ok && <p className="mt-4 rounded-lg bg-emerald-50 text-emerald-700 px-3 py-2">{ok}</p>}
            {err && <p className="mt-4 rounded-lg bg-red-50 text-red-700 px-3 py-2">{err}</p>}

            <div className="mt-6 flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-5 py-3 disabled:opacity-60"
              >
                {loading ? "Gönderiliyor..." : "Teklif Al"}
              </button>
              <a
                href="https://wa.me/905369298606"
                className="inline-flex items-center justify-center rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold px-5 py-3"
              >
                WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
