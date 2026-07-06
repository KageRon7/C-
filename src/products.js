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
    id: "bakuchiol",
    name: "Bakuchiol Serum",
    desc: "Retinol etkisi, bitki gücüyle. Babchi bitkisinden elde edilen bakuchiol ile hassas ciltlere uygun yaşlanma karşıtı bakım.",
    price: 450,
    unit: "30 ml",
    tint: "#E4EADB",
    art: "bakuchiol",
  },
  {
    id: "vitamin-c",
    name: "%5 Vitamin C Serum",
    desc: "Bitkilerin gücüyle aydınlanan bir cilt. Stabil C vitamini ve bitkisel antioksidanlarla ton eşitleyici günlük serum.",
    price: 380,
    unit: "30 ml",
    tint: "#F4E3CC",
    art: "vitc",
  },
  {
    id: "aynisefa",
    name: "Aynısefa Merhemi",
    desc: "İyileşmenin ilk adımı, yatıştırıcı bakım. Aynısefa (calendula) özüyle tahriş olmuş ciltleri rahatlatan yoğun merhem.",
    price: 220,
    unit: "50 ml",
    tint: "#F5ECD1",
    art: "salve",
  },
  {
    id: "gunes-kremi",
    name: "Mineral Filtreli Güneş Kremi",
    desc: "Non-nano çinko oksit ile doğal koruma. Kimyasal filtre içermeyen, hassas ciltlere ve çocuklara uygun mineral SPF.",
    price: 320,
    unit: "50 ml",
    tint: "#E4E9E8",
    art: "spf",
  },
];
