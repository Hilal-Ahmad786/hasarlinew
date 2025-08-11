export default function CaseStudies(){
  const items=[["2016 Sedan","Ağır hasarlı, aynı gün devir"],["2013 Hatchback","Motor arızalı, adil teklif"],["2018 SUV","Pert kayıtlı, hızlı alım"]];
  return(<section className="py-16 bg-white"><div className="container"><h2 className="mb-8 text-center text-3xl font-bold">Vaka Örnekleri</h2>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">{items.map(([t,d])=>(
      <div key={t} className="card"><h3 className="text-lg font-semibold text-brand-700">{t}</h3><p className="mt-2 text-slate-600">{d}</p></div>
    ))}</div></div></section>);}
