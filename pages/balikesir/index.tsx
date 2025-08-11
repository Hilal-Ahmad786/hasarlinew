import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function BalikesirPage() {
  return (
    <Layout>
      <CityTemplate
        city="Balıkesir"
        slug="balikesir"
        description="Balıkesir Karesi, Altıeylül, Bandırma, Edremit ve çevresinde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-amber-600"
        gradientTo="to-orange-700"
        tags={["Balıkesir hasarlı araç alan","Bandırma kazalı araç","Edremit pert araç"]}
        neighborhoods={["Karesi","Altıeylül","Bandırma","Edremit","Ayvalık","Burhaniye","Gömeç","Erdek","Sındırgı","Gönen"]}
        faqs={[
          {q:"Ekspertiz nerede yapılır?", a:"Yerinde veya anlaşmalı servis noktasında; siz nasıl isterseniz."}
        ]}
      />
    </Layout>
  );
}
