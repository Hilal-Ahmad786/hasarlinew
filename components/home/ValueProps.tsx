export default function ValueProps(){
  const items=[["Yerinde Ekspertiz","Bulunduğunuz yerde ekspertiz"],["Anında Ödeme","Nakit veya EFT seçenekleri"],["Resmi Prosedür","Tüm işlemler noter onaylı"]];
  return(<section className="py-16 bg-slate-100"><div className="container"><h2 className="mb-8 text-center text-3xl font-bold">Değer Önerilerimiz</h2><div className="grid grid-cols-1 gap-6 md:grid-cols-3">{items.map(([t,d])=>(
    <div key={t} className="card"><h3 className="text-lg font-semibold text-brand-700">{t}</h3><p className="mt-2 text-slate-600">{d}</p></div>
  ))}</div></div></section>);}
