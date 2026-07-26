# YEGANENATURAL — Ana Sayfa UI/UX Wireframe Planı (CRO Odaklı)

> Referans tarz: Rosece, Homemade Aromaterapi, Atölyeka.
> İlke: Bol beyaz alan, organik/botanik doku, az ama net mesaj, her ekranda tek birincil aksiyon.
> Altyapı: Ticimax — her bölüm bağımsız bir modül (blok) olarak tasarlandı; sürükle-bırak ile yönetilebilir.

---

## Sayfa Omurgası (yukarıdan aşağıya)

```
┌──────────────────────────────────────────────────────┐
│ 1. TOPBAR — kayan duyuru bandı (kargo + kod)         │
├──────────────────────────────────────────────────────┤
│ 2. HEADER — logo, 8 kategorili menü, arama/sepet     │  ← sticky
├──────────────────────────────────────────────────────┤
│ 3. HERO — "Doğal Parfümler" banner + H1 + CTA        │
│    (altında ince güven şeridi)                       │
├──────────────────────────────────────────────────────┤
│ 4. ALT KATEGORİ VİTRİNİ — 5 görsel blok              │
├──────────────────────────────────────────────────────┤
│ 5. ÇOK SATANLAR — 10 ürün kartı (2×5 grid)           │
├──────────────────────────────────────────────────────┤
│ 6. ÖZEL PARFÜM & SPREY — İnşirah/Nevbahar/           │
│    Dilfiruz/Akar spreyi imza koleksiyon bandı        │
├──────────────────────────────────────────────────────┤
│ 7. BLOG — 3 yazı kartı                               │
├──────────────────────────────────────────────────────┤
│ 8. FOOTER — bülten (%10 kod) + linkler + iletişim    │
└──────────────────────────────────────────────────────┘
```

---

## 1) TOPBAR — Kayan Duyuru Bandı

**Amaç:** Satın alma itirazlarını (kargo ücreti, kargo günü) sayfa açılır açılmaz cevaplamak ve ilk sipariş kodunu duyurmak.

- **Yerleşim:** Tam genişlik, 36–40px yükseklik, koyu zeytin-kahve zemin üzerine krem metin. Sağdan sola sürekli akan tek satır (marquee).
- **İçerik (değişmeden, sırayla):**
  1. Kargo günlerimiz Salı ve Perşembe günleri.
  2. 2500 TL üzeri alışverişlere kargo ücretsizdir.
  3. İlk alışverişe özel %10 indirim kodu: **SARE10**
- **CRO notları:**
  - `SARE10` kodu bant içinde **bold + vurgu renginde**; akış üzerine gelince (hover) duraklar ki kullanıcı kodu okuyup kopyalayabilsin.
  - Akış hızı yavaş tutulur (~30 sn/tur); hızlı marquee okunmaz ve "ucuz" algı yaratır.
  - `prefers-reduced-motion` tercihinde animasyon durur (erişilebilirlik).

## 2) HEADER — Logo ve Menü

**Amaç:** Her an görünür navigasyon + sepete tek dokunuş. Sticky header, sepette ürün varken dönüşümü doğrudan etkiler.

- **Yerleşim (desktop):** İki katman.
  - Üst satır: solda mobil menü (sadece mobilde), **ortada serif logotype "YEGANENATURAL"**, sağda arama / hesap / sepet ikonları (sepette adet rozeti).
  - Alt satır: ortalanmış yatay menü — **Ana Sayfa | Tüm ürünler | Cilt bakımı | Vücut bakımı | Anne-bebek ürünleri | Hidrosoller / Tonikler | Doğal Parfümler | Merhemler ve balsamlar** (yalnızca bu 8 madde, ekstra yok).
- **Yerleşim (mobil):** Hamburger + logo + sepet. Menü soldan açılan tam yükseklik çekmece; kategoriler büyük dokunma alanlı liste.
- **Davranış:** `sticky top-0`, hafif blur'lü yarı saydam krem zemin, aşağı kayınca ince alt çizgi. Topbar sticky **değildir** — ekranı yemesin.
- **CRO notları:**
  - Menüde hover'da zarif alt çizgi (adaçayı yeşili); aktif sayfa kalın.
  - Sepet ikonu her zaman en sağda (alışılmış konum), rozet rengi toprak/tarçın — sayfadaki tek "sıcak" vurgu olduğu için gözü çeker.
  - Arama görünür ikon olarak durur; doğal kozmetikte kullanıcılar ürün adıyla arar ("kantaron", "centella").

## 3) HERO — "Doğal Parfümler" Banner

**Amaç:** 3 saniyede markayı ("el yapımı, doğal") ve sezonun yıldız kategorisini (doğal parfüm) anlatıp tek CTA'ya yönlendirmek.

- **Yerleşim:** Tam genişlik, ~70vh. Görsel sağ ağırlıklı: keten/taş dokulu zemin üzerinde amber şişeli doğal parfüm, etrafında kuru çiçek-dal öğeleri, doğal gün ışığı. Metin bloğu solda, geniş boşluk içinde:
  - Üst etiket (kicker): "YENİ KOLEKSİYON • DOĞAL PARFÜMLER"
  - **H1:** "Tenine İyi Gelen Koku: Doğadan Damıtılmış El Yapımı Parfümler"
  - Alt metin (1 cümle): "Sentetik esans yok; yalnızca çiçekler, bitkiler ve küçük partiler hâlinde taze üretim."
  - **Birincil CTA:** "Doğal Parfümleri Keşfet" (dolgulu, adaçayı yeşili)
  - İkincil link: "Tüm Ürünleri Gör →" (metin link — birincil CTA ile rekabet etmez)
- **Güven şeridi (hero'nun alt kenarı, aynı modül içinde):** 4 mikro madde ikonlu tek satır: %100 El Yapımı • Doğal İçerik • Salı & Perşembe Kargo • Güvenli Ödeme.
- **CRO notları:**
  - Tek H1, tek birincil buton: seçim felci yok.
  - H1 fayda odaklı ("tenine iyi gelen"), kategori adı H1 içinde geçiyor (SEO).
  - Görselde yüz/insan yoksa şişe + botanik kompozisyon en iyi performansı verir (referans markaların da tercihi).
  - Mobilde metin görselin üstünde, buton tam genişlik, başparmak erişim alanında.

## 4) ALT KATEGORİ VİTRİNİ — 5 Görsel Blok

**Amaç:** Hero'yu geçen ama ne alacağını bilmeyen ziyaretçiyi ("ürün gezici") 1 tıkta doğru rafa indirmek.

- **Yerleşim:** Bölüm başlığı ortalı ("Ne Aramıştınız?"). Altında yan yana 5 dikey kart (4:5 oran), sırası sabit:
  1. Güneş koruyucu · 2. Cilt bakım setleri · 3. Deodorantlar · 4. Doğal parfümler · 5. Saç bakımı
- Kart: kategoriyi anlatan tek ürünlü sade görsel, altta kategori adı + ince "Keşfet →". Hover'da görsel %4 zoom.
- **Mobil:** Yatay kaydırmalı şerit (snap'li) — 5 blok alt alta uzun sayfa yaratmasın.
- **CRO notları:**
  - "Cilt bakım setleri" 2. sırada: set = yüksek sepet ortalaması; göz Z-deseninde soldan 2. bloğa erken düşer.
  - Kartların tamamı tıklanabilir (sadece yazı değil).
  - Kategori görsellerinde zemin rengi paletten seçilir; vitrin tek parça durur.

## 5) ÇOK SATANLAR — 10 Ürün

**Amaç:** Sosyal kanıtla ("herkes bunu alıyor") en garantili ürünleri öne koymak; ana sayfadan direkt sepete ekletmek.

- **Yerleşim:** Başlık solda "Çok Satanlar" + kısa alt metin; sağda "Tümünü Gör →". Desktop'ta **5 sütun × 2 satır grid**, mobilde 2 sütun.
- **Sergilenecek 10 ürün (sabit):** Lavantalı kantaron merhemi, Kuyruk yağlı merhem, El-Vücut losyonu, Güneş kremi, Dudak balmı renkli, Losyon deodorant, Gece kremi, Centella krem, Leke kremi, Saç parfümü.
- **Ürün kartı anatomisi (yukarıdan aşağı):**
  1. Kare görsel (1:1), krem zemin, yumuşak köşe — üst köşede "Çok Satan" rozeti (toprak rengi)
  2. Ürün adı (2 satır sınırı)
  3. Yıldız + değerlendirme sayısı (sosyal kanıt)
  4. Fiyat (kalın); varsa üstü çizili eski fiyat
  5. "Sepete Ekle" butonu — kart genişliğinde, çerçeveli; hover'da dolgulu
- **CRO notları:**
  - Rozet + yıldız + adet ("128 değerlendirme") üçlüsü kanıt yığını oluşturur.
  - Sepete ekle ana sayfada çalışır (Ticimax hızlı ekleme) — ürün sayfasına gitme zorunluluğu sürtünmedir.
  - Kart görselleri aynı açı/zeminde çekilir; grid "katalog" değil "koleksiyon" gibi durur.

## 6) ÖZEL PARFÜM & SPREY BÖLÜMÜ — İmza Koleksiyon

**Amaç:** İnşirah, Nevbahar, Dilfiruz ve Akar spreyini "markanın imzası" olarak premium çerçevede konumlamak; hero'daki parfüm mesajını derinleştirmek.

- **Yerleşim:** Tam genişlik, açık adaçayı/bej zeminli **kontrast bant** (sayfanın krem akışını kırar, göz durur). Solda editoryal sütun: kicker "İMZA KOLEKSİYON", H2 "Ruh Hâlinize Eşlik Eden Kokular", 2 cümle hikâye, CTA "Koleksiyonu İncele". Sağda 4 kart (2×2 / geniş ekranda 4'lü satır):
  - **İnşirah** — ferahlatan çiçeksi; **Nevbahar** — bahar bahçesi; **Dilfiruz** — sıcak, oryantal; **Akar spreyi** — ev & tekstil kokusu.
- Kartlar: uzun şişe görseli (3:4), isim (serif), tek satır koku tarifi, "İncele →".
- **CRO notları:**
  - İsimler özgün (İnşirah, Dilfiruz…) → tek satırlık koku tarifi şart, yoksa kullanıcı kartı anlamlandıramaz.
  - Bu bölüm bilinçli olarak "Sepete Ekle" yerine "İncele" kullanır: parfüm keşif ürünüdür, hikâyeyle satılır; ürün sayfası notaları anlatır.
  - Zemin rengi değişimi sayfa monotonluğunu kırar → kaydırma derinliği (scroll depth) artar.

## 7) BLOG BÖLÜMÜ

**Amaç:** Güven ve uzmanlık inşası (doğal kozmetikte alıcı eğitimle ikna olur) + SEO trafiği.

- **Yerleşim:** Footer'dan hemen önce. Başlık "Doğal Bakım Günlüğü" + "Tüm Yazılar →". 3 yatay kart: görsel (16:10), kategori etiketi, başlık, 2 satır özet, "Devamını Oku →".
- Örnek başlıklar: "Hidrosol Nedir, Nasıl Kullanılır?", "Cilt Tipinize Göre Doğal Bakım Rutini", "Kantaron Yağının Hikâyesi: Tarladan Kavanoza".
- **CRO notları:** Başlıklar soru/rehber formatında (arama niyetiyle birebir eşleşir). Yazı içlerinden ilgili ürünlere link verilir — blog, ürün sayfasına giden yan kapıdır.

## 8) FOOTER

- **Üst bant (bülten):** Adaçayı yeşili zemin: "İlk siparişinize %10 indirim — kod: SARE10" + e-posta alanı + "Bültene Katıl" butonu. (Topbar'daki kodla aynı vaat; tutarlılık güven verir, e-posta listesi büyür.)
- **Ana footer (koyu zemin, 4 sütun):** Marka özeti + sosyal ikonlar (Instagram, WhatsApp) | Kategoriler | Kurumsal (Hakkımızda, SSS, Kargo & İade, İletişim) | İletişim + kargo günleri hatırlatması.
- **Alt çizgi:** © YEGANENATURAL, yasal linkler (KVKK, Mesafeli Satış), güvenli ödeme logoları.
- **CRO notu:** Kargo & iade linkleri footer'da net durur; ödeme logoları son güven sinyalidir.

---

## Genel CRO Prensipleri (tüm sayfa)

1. **Tek vurgu rengi disiplini:** Sıcak toprak/tarçın tonu yalnızca rozet, sepet rozeti ve kritik vurgularda; adaçayı yeşili tüm birincil butonlarda. Kullanıcı "yeşil = aksiyon" öğrenir.
2. **Boşluk hiyerarşisi:** Bölümler arası 96–128px (desktop) dikey boşluk; premium algı boşlukla kurulur, süsle değil.
3. **Mobil öncelik:** Trafiğin ~%80'i mobil (Instagram kaynaklı marka). Tüm butonlar min 44px dokunma alanı, karuseller parmak kaydırmalı.
4. **Hız:** Görseller WebP + lazy-load (hero hariç), tek font ailesi çifti, ikonlar inline SVG.
5. **Tutarlı köşe yarıçapı:** 12–16px yumuşak köşe her kartta — organik hissiyatın sessiz taşıyıcısı.
