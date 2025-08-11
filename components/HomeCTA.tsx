export default function HomeCTA() {
    return (
      <section className="bg-brand-600 py-16 on-dark">
        <div className="container text-center">
          <h2 className="mb-3 text-3xl font-bold">Aracınızı Hemen Değerlendirelim</h2>
          <p className="mb-8 text-lg text-white/90">En uygun fiyat, aynı gün devir ve ödeme.</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a href="tel:+905369298606" className="btn bg-white text-ink hover:bg-white/90">📞 Hemen Ara</a>
            <a
              href="https://wa.me/905369298606"
              className="btn text-white"
              style={{ backgroundColor: "#25D366" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#128C7E")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#25D366")}
            >
              💬 WhatsApp: Teklif Al
            </a>
          </div>
        </div>
      </section>
    );
  }
  