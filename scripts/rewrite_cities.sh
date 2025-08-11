#!/usr/bin/env bash
set -euo pipefail

write_city () {
  SLUG="$1"
  NAME="$2"
  DESC="$3"
  A="$4"
  B="$5"
  C="$6"

  mkdir -p "pages/$SLUG"

  cat > "pages/$SLUG/index.tsx" <<'TSX'
import Head from "next/head";
import Layout from "../../components/Layout";
import JSONLD from "../../components/seo/JSONLD";
import CityHero from "../../components/city/CityHero";
import CityHighlights from "../../components/city/CityHighlights";
import CityNeighborhoods from "../../components/city/CityNeighborhoods";
import CityFAQ from "../../components/city/CityFAQ";
import CityCTA from "../../components/city/CityCTA";

type Group = { title: string; items: string[] };

TSX

  # Now append the instance-specific content with expansions ON (no quotes)
  cat >> "pages/$SLUG/index.tsx" <<TSX
const city = "$NAME";
const description = "$DESC";

const NEIGHBOR_GROUPS: Group[] = [
  { title: "Merkez & Yakın Çevre", items: $A },
  { title: "Öne Çıkan Bölgeler", items: $B },
  { title: "Diğer İlçeler", items: $C },
];

export default function ${NAME// /}Page() {
  const faqs: [string,string][] = [
    ["$NAME’da hasarlı/kazalı araç alımı nasıl işliyor?", "Yerinde ekspertiz ile hızlı değerleme yapıp aynı gün noter devri ve ödeme sağlıyoruz."],
    ["Çekici ücreti var mı?", "Hayır. $NAME genelinde çekici ücretsizdir."],
    ["Çalışmayan araç olur mu?", "Evet, yürümeyen araçları da çekici ile alıyoruz."],
  ];

  return (
    <Layout>
      <Head>
        <title>$NAME Hasarlı/Kazalı/Pert Araç Alan • Marmara PERT</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={"https://yoursite.com/$SLUG"} />
      </Head>

      <JSONLD data={{
        "@context":"https://schema.org",
        "@type":"LocalBusiness",
        name:"Marmara PERT - $NAME",
        areaServed:"$NAME",
        description
      }} />

      <CityHero
        city={city}
        intro={description}
        tags={[city.toLowerCase()+" hasarlı araç alan", city.toLowerCase()+" kazalı araç alımı", city.toLowerCase()+" pert / motor arızalı araç"]}
      />

      <CityHighlights
        items={[
          {icon:"⚡", title:"Hızlı Teklif", desc:"30 dk içinde adil fiyat"},
          {icon:"🧾", title:"Aynı Gün Devir", desc:"Noter + sözleşme + güvenli ödeme"},
          {icon:"🚚", title:"Ücretsiz Çekici", desc:"Yürümeyen araçlarda dahi çekici bizden"},
        ]}
      />

      <CityNeighborhoods city={city} groups={NEIGHBOR_GROUPS} />
      <CityFAQ faqs={faqs} />
      <CityCTA city={city} />
    </Layout>
  );
}
TSX

  echo "✓ Wrote pages/$SLUG/index.tsx"
}

# --------- WRITE ALL MARMARA CITIES ---------
write_city istanbul "İstanbul" "İstanbul hasarlı araç alan, kazalı araç alımı, pert ve motor arızalı araçlarda ücretsiz çekici ve aynı gün devir." \
'["Beşiktaş","Şişli","Beyoğlu","Kadıköy","Üsküdar","Fatih","Bakırköy"]' \
'["Kağıthane","Sarıyer","Ataşehir","Bahçelievler","Bağcılar","Esenler"]' \
'["Pendik","Kartal","Tuzla","Maltepe","Ümraniye","Sancaktepe","Avcılar","Beylikdüzü","Esenyurt"]'

write_city bursa "Bursa" "Bursa hasarlı araç alan, kazalı/pert araç alımı; Osmangazi, Nilüfer, Yıldırım genelinde yerinde ekspertiz." \
'["Osmangazi","Nilüfer","Yıldırım"]' \
'["Gürsu","Kestel","Mudanya","Karacabey"]' \
'["İnegöl","Gemlik","Mustafakemalpaşa","Orhangazi","Yenişehir"]'

write_city kocaeli "Kocaeli" "Kocaeli hasarlı araç alan: İzmit, Gebze, Kartepe, Derince’de aynı gün devir ve ücretsiz çekici." \
'["İzmit","Gebze","Derince"]' \
'["Kartepe","Başiskele","Gölcük"]' \
'["Körfez","Kandıra","Dilovası","Çayırova","Darıca"]'

write_city sakarya "Sakarya" "Sakarya hasarlı araç alan, Adapazarı • Serdivan • Erenler’de hızlı teklif ve noter devri." \
'["Adapazarı","Serdivan","Erenler"]' \
'["Arifiye","Sapanca","Akyazı"]' \
'["Hendek","Karasu","Pamukova","Ferizli","Kocaali"]'

write_city yalova "Yalova" "Yalova hasarlı/kazalı araç alımı, merkez ve ilçelerde ücretsiz çekici ile profesyonel süreç." \
'["Merkez","Çiftlikköy","Altınova"]' \
'["Termal","Armutlu"]' \
'["Çınarcık","Subaşı","Taşköprü"]'

write_city balikesir "Balıkesir" "Balıkesir hasarlı araç alan; Karesi, Altıeylül, Bandırma’da yerinde ekspertiz ve anında ödeme." \
'["Karesi","Altıeylül","Bandırma"]' \
'["Edremit","Ayvalık","Burhaniye"]' \
'["Gönen","Susurluk","Erdek","Sındırgı"]'

write_city canakkale "Çanakkale" "Çanakkale kazalı/hasarlı araç alımı; merkez, Biga, Çan bölgelerinde hızlı teklif." \
'["Merkez","Biga","Çan"]' \
'["Gelibolu","Ezine","Bayramiç"]' \
'["Ayvacık","Lapseki","Yenice"]'

write_city tekirdag "Tekirdağ" "Tekirdağ hasarlı araç alan; Süleymanpaşa, Çorlu, Çerkezköy odaklı profesyonel alım." \
'["Süleymanpaşa","Çorlu","Çerkezköy"]' \
'["Kapaklı","Ergene","Saray"]' \
'["Hayrabolu","Malkara","Muratlı","Şarköy"]'

write_city edirne "Edirne" "Edirne hasarlı/kazalı araç alımı; Merkez, Keşan, Uzunköprü’de ücretsiz çekici." \
'["Merkez","Keşan","Uzunköprü"]' \
'["Havsa","İpsala","Meriç"]' \
'["Lalapaşa","Süloğlu","Enez"]'

write_city kirklareli "Kırklareli" "Kırklareli hasarlı/pert araç alımı; Lüleburgaz, Babaeski ve Merkez’de hızlı değerleme." \
'["Lüleburgaz","Babaeski","Merkez"]' \
'["Vize","Pınarhisar"]' \
'["Demirköy","Kofçaz","Pehlivanköy"]'

write_city bilecik "Bilecik" "Bilecik hasarlı/kazalı araç alan; Merkez, Bozüyük, Osmaneli bölgelerinde yerinde ekspertiz." \
'["Merkez","Bozüyük","Osmaneli"]' \
'["Söğüt","Gölpazarı"]' \
'["Pazaryeri","Yenipazar","İnhisar"]'

