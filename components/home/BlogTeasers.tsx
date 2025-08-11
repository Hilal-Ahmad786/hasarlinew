export default function BlogTeasers(){
  const posts=[["Hasarlı Araç Satış Rehberi","#","Hasarlı araç satışında bilmeniz gerekenler"],["Pert Kayıt Nedir?","#","Pert kaydı ve etkileri"],["Motor Arızası Belirtileri","#","En yaygın arıza belirtileri"]];
  return(<section className="py-16 bg-slate-100"><div className="container"><h2 className="mb-8 text-center text-3xl font-bold">Bilgi Merkezi</h2>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">{posts.map(([t,href,d])=>(
      <a key={t} href={href} className="card hover:no-underline"><h3 className="text-lg font-semibold text-brand-700">{t}</h3><p className="mt-2 text-slate-600">{d}</p></a>
    ))}</div></div></section>);}
