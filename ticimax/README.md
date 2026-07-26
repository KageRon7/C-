# YEGANENATURAL — Ticimax Ana Sayfa Mimarisi

El yapımı doğal kozmetik / aromaterapi markası **YEGANENATURAL** için hazırlanan,
CRO (dönüşüm oranı optimizasyonu) odaklı ana sayfa mimarisi ve kod iskeleti.
Referans tarz: Rosece, Homemade Aromaterapi, Atölyeka — minimalist, organik,
bol beyaz alanlı, botanik hissiyat. **Mor renk kullanılmaz.**

## Dosyalar

| Dosya | İçerik |
|---|---|
| [`index.html`](index.html) | Ana sayfanın Tailwind CSS ile yazılmış modüler iskeleti (8 bağımsız bölüm) |
| [`docs/wireframe-plani.md`](docs/wireframe-plani.md) | Bölüm bölüm CRO odaklı UI/UX yerleşim planı |
| [`docs/stil-rehberi.md`](docs/stil-rehberi.md) | Renk paleti (4 HEX), tipografi, bileşen ve görsel kuralları |

## Önizleme

`index.html` dosyasını tarayıcıda açmanız yeterli — fontlar Google Fonts'tan,
Tailwind ise Play CDN'den yüklenir; başka kurulum gerekmez. Tüm görseller şimdilik
paletten üretilmiş zarif yer tutuculardır (`.ph` sınıfı); gerçek görseller hazır
olduğunda bu `div`'leri `<img>` etiketiyle değiştirmeniz yeterlidir.

## Ticimax Entegrasyon Haritası

`index.html` içindeki her bölüm, büyük yorum başlıklarıyla (MODÜL 1…8) ayrılmıştır
ve Ticimax panelindeki bir modüle karşılık gelir:

| # | Bölüm (`id`) | Ticimax karşılığı |
|---|---|---|
| 1 | `#topbar` | Kayan Yazı / Duyuru Modülü |
| 2 | `#header` | Header şablonu + Menü Yönetimi (8 kategori birebir tanımlanmalı) |
| 3 | `#hero` | Banner / Slider Modülü (tam genişlik) + güven şeridi (HTML alanı) |
| 4 | `#kategori-vitrini` | Kategori Banner / Vitrin Modülü (5 blok, sıra sabit) |
| 5 | `#cok-satanlar` | Ürün Vitrini Modülü — vitrin tipi "Çok Satanlar", 10 ürün elle atanır |
| 6 | `#parfum-sprey` | HTML / Özel Alan Modülü (İnşirah, Nevbahar, Dilfiruz, Akar spreyi) |
| 7 | `#blog` | Blog Modülü (son 3 yazı) |
| 8 | `#footer` | Footer şablonu + E-Bülten Modülü |

### Entegrasyon notları

- **CSS:** `<style>` bloğundaki özel kurallar (marquee, placeholder) Ticimax'ta
  "Özel CSS" alanına taşınabilir.
- **Üretim için Tailwind:** Play CDN yalnızca geliştirme/önizleme içindir.
  Canlıda ya derlenmiş tek CSS dosyası kullanın
  (`npx tailwindcss -i input.css -o yegane.css --minify` ile üretilir ve
  Ticimax tema dosyalarına eklenir) ya da sınıfları temanın kendi CSS'ine çevirin.
- **Yer tutucu veriler:** Ürün fiyatları, yıldız puanları ve değerlendirme sayıları
  örnektir; Ticimax ürün verisinden dinamik gelecektir.
- **Görsel boyutları:** Hero 2400×1200, kategori 800×1000 (4:5), ürün 1000×1000 (1:1),
  imza koleksiyon 900×1200 (3:4), blog 1200×750 (16:10). Tümü WebP, hero dışında lazy-load.
