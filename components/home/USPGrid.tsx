export default function USPGrid(){
  const usps=[["Şeffaf Fiyat","Ekspertiz raporuna dayalı net teklif"],["Hızlı Süreç","30 dk içinde teklif"],["Güvenli Devir","Noter + sözleşme + fatura"],["Ücretsiz Çekici","Tüm Marmara'da çekici"]];
  return(<section className="py-16 bg-white"><div className="container"><h2 className="mb-8 text-center text-3xl font-bold">Neden Biz?</h2><div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">{usps.map(([t,d])=>(
    <div key={t} className="card"><h3 className="text-lg font-semibold text-brand-700">{t}</h3><p className="mt-2 text-slate-600">{d}</p></div>
  ))}</div></div></section>);}
