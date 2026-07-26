# YEGANENATURAL — Stil Rehberi (Renk & Tipografi)

> Kural: **Mor ve mor türevleri (lila, lavanta moru, eflatun) hiçbir yerde kullanılmaz.**
> Lavanta ürünlerinde bile vurgu, yeşil-toprak ekseninde kalır.

---

## 1) Renk Paleti — 4 Ana Renk

| Renk | HEX | İsim | Kullanım Alanı |
|---|---|---|---|
| ![#FAF6EF](https://placehold.co/24x24/FAF6EF/FAF6EF) | `#FAF6EF` | **Kırık Krem** | Ana sayfa zemini, ürün kartı arka planları — sitenin "havası" |
| ![#7C8A6E](https://placehold.co/24x24/7C8A6E/7C8A6E) | `#7C8A6E` | **Adaçayı Yeşili** | Birincil marka rengi: butonlar, linkler, hover, bülten bandı |
| ![#B67B4F](https://placehold.co/24x24/B67B4F/B67B4F) | `#B67B4F` | **Fırınlanmış Toprak** | Vurgu: "Çok Satan" rozetleri, sepet rozeti, kampanya vurgusu — az ve stratejik |
| ![#3E3830](https://placehold.co/24x24/3E3830/3E3830) | `#3E3830` | **Koyu Zeytin Kahvesi** | Tüm metinler, topbar ve footer zemini |

**Kullanım oranı (60-30-10 kuralı):** ~%60 Kırık Krem, ~%25 Koyu Zeytin Kahvesi (metin/footer), ~%10 Adaçayı Yeşili, ~%5 Fırınlanmış Toprak. Toprak rengi ne kadar az kullanılırsa o kadar güçlü çalışır.

**Yardımcı ara tonlar** (ana paletten türetilmiş, serbestçe kullanılabilir):

| HEX | Kullanım |
|---|---|
| `#EAE0CF` | Kum beji — bölüm zemin değişimi, kart çerçeveleri |
| `#EEF1E8` | Açık adaçayı — imza koleksiyon bandı zemini, hover zeminleri |
| `#5F6D53` | Koyu adaçayı — buton hover durumu |

## 2) Tipografi

### Önerilen çift (birincil)

| Rol | Font | Neden |
|---|---|---|
| Başlıklar (H1–H3, logo) | **Fraunces** (serif) | Modern-organik serif; "el yapımı ama profesyonel" dengesi. Optik boyut ekseni sayesinde büyük punto zarif, küçük punto okunaklı. |
| Metin / UI | **Figtree** (sans-serif) | Yumuşak, geometrik, sıcak sans; buton ve fiyat gibi UI öğelerinde çok net. |

### Alternatif çift

| Rol | Font | Karakter |
|---|---|---|
| Başlıklar | **Marcellus** | Daha klasik, Roma esintili — "butik apotek" havası |
| Metin / UI | **Jost** | İnce, modern, ferah |

Her iki çift de Google Fonts'ta ücretsizdir ve **latin-ext (Türkçe karakter) desteğine sahiptir** (ğ, ş, İ, ı sorunsuz).

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Tip ölçeği (desktop → mobil)

| Öğe | Boyut | Ağırlık |
|---|---|---|
| H1 (hero) | 52px → 34px | Fraunces 500 |
| H2 (bölüm başlığı) | 36px → 26px | Fraunces 500 |
| H3 / ürün adı | 17px | Figtree 500 |
| Gövde metni | 16px / 1.7 satır | Figtree 400 |
| Kicker / etiket | 12px, %12 harf aralığı, büyük harf | Figtree 600 |
| Fiyat | 17px | Figtree 700 |

## 3) Bileşen Kuralları

- **Birincil buton:** Adaçayı zemin `#7C8A6E`, krem metin, 12px köşe, 14px/28px iç boşluk; hover `#5F6D53`. Gölge yok — düz ve sakin.
- **İkincil buton:** Şeffaf zemin + 1px koyu çerçeve; hover'da adaçayı dolgu.
- **Kartlar:** 12–16px köşe yarıçapı, gölge yerine 1px `#EAE0CF` çerçeve veya zemin farkı. Sert gölge = plastik his; kaçının.
- **Rozetler:** Fırınlanmış Toprak zemin, krem metin, 10–11px büyük harf.
- **İkonlar:** İnce çizgili (1.5px stroke) hat ikonları — dolgulu ikon kullanmayın.

## 4) Görsel Sanat Yönetimi

- Zeminler: keten kumaş, ham ahşap, taş, kraft — paletle aynı ton ailesinde.
- Işık: doğal, yumuşak gün ışığı; stüdyo flaşı ve sert gölge yok.
- Sahne: ürün + 1-2 botanik öğe (kuru dal, çiçek, yaprak). Kalabalık kompozisyon yok.
- Ürün çekimleri tek açı standardında (hafif üstten 15°), 1:1 oran, WebP formatı.
