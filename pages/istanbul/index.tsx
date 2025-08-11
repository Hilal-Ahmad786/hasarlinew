import Layout from "../../components/Layout";
import CityTemplate from "../../components/city/CityTemplate";

export default function IstanbulPage() {
  return (
    <Layout>
      <CityTemplate
        city="İstanbul"
        slug="istanbul"
        description="İstanbul Avrupa ve Anadolu Yakası'nda hasarlı, kazalı, pert ve motor arızalı araç alımı. Ücretsiz ekspertiz, aynı gün noter, anında nakit."
        gradientFrom="from-indigo-700"
        gradientTo="to-teal-600"
        tags={["İstanbul hasarlı araç alan","İstanbul kazalı araç alımı","İstanbul pert araç","Avrupa & Anadolu Yakası"]}
        neighborhoods={[
          "Kadıköy","Ümraniye","Ataşehir","Kartal","Maltepe","Pendik",
          "Beşiktaş","Şişli","Kağıthane","Bakırköy","Bahçelievler","Bağcılar",
          "Esenyurt","Avcılar","Beylikdüzü","Sarıyer","Beyoğlu","Üsküdar"
        ]}
        faqs={[
          {q:"Çalışmayan araç olur mu?", a:"Evet, çekici desteği ile alıyoruz; İstanbul içinde çekici ücretsizdir."},
          {q:"Ödeme nasıl yapılır?", a:"Noter satışında EFT/havale veya nakit—tercihinize göre."}
        ]}
      />
    </Layout>
  );
}
