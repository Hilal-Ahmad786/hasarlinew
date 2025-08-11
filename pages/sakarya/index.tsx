import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function SakaryaPage() {
  return (
    <Layout>
      <CityTemplate
        city="Sakarya"
        slug="sakarya"
        description="Sakarya Adapazarı, Serdivan ve Erenler başta olmak üzere tüm ilçelerde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-green-700"
        gradientTo="to-emerald-500"
        tags={["Sakarya hasarlı araç alan","Adapazarı kazalı araç","Serdivan pert araç","Erenler motor arızalı araç"]}
        neighborhoods={["Adapazarı","Serdivan","Erenler","Akyazı","Hendek","Sapanca","Karasu","Karapürçek","Pamukova","Ferizli"]}
        faqs={[
          {q:"Ne kadar sürede teklif alırım?", a:"Genellikle 30 dakika içinde ön teklif veriyoruz."}
        ]}
      />
    </Layout>
  );
}
