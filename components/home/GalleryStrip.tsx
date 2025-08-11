export default function GalleryStrip(){
  const boxes=new Array(6).fill(0);
  return(<section className="py-16 bg-white"><div className="container"><h2 className="mb-8 text-center text-3xl font-bold">Galeri</h2>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{boxes.map((_,i)=>(<div key={i} className="aspect-[4/3] rounded-xl bg-gradient-to-br from-brand-200 to-brand-100" />))}</div>
  </div></section>);}
