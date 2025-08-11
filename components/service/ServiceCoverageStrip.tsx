export default function ServiceCoverageStrip() {
  const cities = ["İstanbul","Bursa","Kocaeli","Sakarya","Yalova","Tekirdağ","Edirne","Kırklareli","Balıkesir","Bilecik","Çanakkale"];
  return (
    <section className="bg-slate-900 py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h3 className="text-white/90 font-semibold">Hizmet Bölgeleri</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {cities.map((c)=>(
            <span key={c} className="text-white/90 rounded-full bg-white/10 ring-1 ring-white/15 px-3 py-1.5 text-sm">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
