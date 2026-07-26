# Yegane Natural — Tek Sayfalık E-Ticaret Vitrini

Instagram'da hizmet veren **Yegane Natural** markası için React ile geliştirilmiş,
mobil öncelikli, tek sayfalık vitrin sitesi. Marka; gıda mühendisi formülleriyle
hazırlanan, Sağlık Bakanlığı bildirimli holistik aromaterapi ve doğal bakım
ürünleri (dermokozmetik) sunar. Sepet veya ödeme altyapısı yoktur; tüm siparişler
her ürün kartındaki **"WhatsApp'tan Sipariş Ver"** butonuyla, ürün adını içeren
hazır mesajla WhatsApp üzerinden alınır.

## Özellikler

- **React + lucide-react** ile bileşen tabanlı tek sayfa uygulaması
- Her ürün için dinamik `wa.me` linki:
  `https://wa.me/905555555555?text=Merhaba, [Ürün Adı] isimli ürün hakkında bilgi almak ve sipariş vermek istiyorum.`
- Aydınlık ve ferah tek tema: kırık beyaz/açık krem zemin, antrasit metin,
  amber şişe ve soft adaçayı yeşili vurgular; başlıklarda Cormorant Garamond
  (serif), metinlerde Figtree (sans-serif) — fontlar Türkçe karakter desteğiyle
  (latin-ext) data-URI olarak gömülüdür, CDN gerekmez
- Tamamen responsive: tek kolon mobil → 3 kolonlu masaüstü grid
- Çıktı **tek bir HTML dosyasıdır** — sunucu, framework veya CDN olmadan
  herhangi bir statik hosta yüklenebilir

## Kullanım

```bash
npm install
npm run build     # dist/index.html ve dist/artifact.html üretir
```

- `dist/index.html` — tarayıcıda doğrudan açılabilen, kendi kendine yeten site
- `dist/artifact.html` — `<head>/<body>` iskeletini kendisi ekleyen ortamlar için
  gövde parçası (ör. Claude Artifacts)

Fontları yeniden indirmek gerekirse: `npm run fonts` (`src/fonts.css` dosyasını üretir).

## Özelleştirme

| Ne | Nerede |
|---|---|
| WhatsApp numarası | `src/products.js` → `PHONE` (uluslararası format, `90...`) |
| Ürünler, fiyatlar, açıklamalar | `src/products.js` → `products` dizisi |
| Instagram hesabı | `src/products.js` → `INSTAGRAM_URL`, `INSTAGRAM_HANDLE` |
| Renk paleti | `src/styles.css` → `:root` içindeki CSS değişkenleri |

Değişiklikten sonra `npm run build` çalıştırıp `dist/index.html` dosyasını yeniden
yayınlamak yeterlidir.

## Ticimax Ana Sayfa Mimarisi

Markanın Ticimax altyapısına taşınacak tam kapsamlı e-ticaret ana sayfası için
hazırlanan wireframe planı, stil rehberi ve modüler Tailwind iskeleti
[`ticimax/`](ticimax/README.md) klasöründedir.
