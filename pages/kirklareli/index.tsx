import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function KirklareliPage() {
  return (
    <Layout>
      <CityTemplate
        city="Kırklareli"
        slug="kirklareli"
        description="Kırklareli Merkez, Lüleburgaz, Babaeski ve çevresinde hasarlı/kazalı/pert araç alımı."
        gradientFrom="from-green-700"
        gradientTo="to-teal-600"
        tags={["Kırklareli hasarlı araç alan","Lüleburgaz kazalı araç","Babaeski pert araç"]}
        neighborhoods={["Merkez","Lüleburgaz","Babaeski","Vize","Kofçaz","Pehlivanköy","Demirköy","Pınarhisar"]}
        faqs={[
          {q:"Araç başkasının üzerine, alım yapar mısınız?", a:"Vekalet/noter süreçleriyle birlikte çözüyoruz; detay için bizi arayın."}
        ]}
      />
    </Layout>
  );
}
