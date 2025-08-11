import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function EdirnePage() {
  return (
    <Layout>
      <CityTemplate
        city="Edirne"
        slug="edirne"
        description="Edirne Merkez, Keşan, Uzunköprü ve tüm ilçelerde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-purple-700"
        gradientTo="to-indigo-600"
        tags={["Edirne hasarlı araç alan","Keşan kazalı araç","Uzunköprü pert araç"]}
        neighborhoods={["Merkez","Keşan","Uzunköprü","Havsa","İpsala","Enez","Lalapaşa","Meriç","Süloğlu"]}
        faqs={[
          {q:"Randevu nasıl alırım?", a:"WhatsApp üzerinden konum atmanız yeterli; aynı gün ziyaret planlarız."}
        ]}
      />
    </Layout>
  );
}
