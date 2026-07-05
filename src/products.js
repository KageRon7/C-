export const PHONE = "905555555555";
export const INSTAGRAM_HANDLE = "@yeganenatural";
export const INSTAGRAM_URL = "https://www.instagram.com/yeganenatural";

export const waLink = (productName) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(
    `Merhaba, [${productName}] isimli ürün hakkında bilgi almak ve sipariş vermek istiyorum.`
  )}`;

export const waContact = `https://wa.me/${PHONE}`;

export const products = [
  {
    id: "sabun",
    name: "Doğal El Yapımı Sabun",
    desc: "Sızma zeytinyağı ve keçi sütüyle, geleneksel soğuk pres yöntemiyle küçük partilerde dökülür.",
    price: 120,
    unit: "110 g",
    tint: "#EDE3C9",
    art: "soap",
  },
  {
    id: "lavanta",
    name: "Organik Lavanta Yağı",
    desc: "Isparta lavantasından buhar distilasyonuyla elde edilen saf, sakinleştirici uçucu yağ.",
    price: 180,
    unit: "10 ml",
    tint: "#E2DCEC",
    art: "lavender",
  },
  {
    id: "serum",
    name: "Arındırıcı Cilt Serumu",
    desc: "Yeşil çay ve papatya özleriyle gözenekleri arındıran, hafif dokulu bitkisel bakım serumu.",
    price: 260,
    unit: "30 ml",
    tint: "#DCE5D2",
    art: "serum",
  },
  {
    id: "krem",
    name: "Doğal Nemlendirici Krem",
    desc: "Shea yağı ve balmumuyla gün boyu derin nem; hassas ciltler için kokusuz formül.",
    price: 220,
    unit: "50 ml",
    tint: "#F0DFD2",
    art: "cream",
  },
  {
    id: "tonik",
    name: "Gül Suyu Toniği",
    desc: "Isparta gülünün ilk distilasyonundan; cildi yatıştırır, gözenekleri sıkılaştırır.",
    price: 140,
    unit: "200 ml",
    tint: "#EFDCDE",
    art: "rose",
  },
  {
    id: "balm",
    name: "Bitkisel Dudak Balmı",
    desc: "Badem yağı ve balmumuyla besleyen, doğal vanilya kokulu onarıcı bakım.",
    price: 90,
    unit: "15 g",
    tint: "#EBE0C4",
    art: "balm",
  },
];
