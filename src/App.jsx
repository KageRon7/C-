import { useEffect, useRef } from "react";
import { Leaf, Sprout, HeartHandshake, ArrowDown, MapPin } from "lucide-react";
import { WHATSAPP_PATH, INSTAGRAM_PATH } from "./brand-icons.js";
import {
  products,
  waLink,
  waContact,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from "./products.js";

const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={WHATSAPP_PATH} />
  </svg>
);

const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={INSTAGRAM_PATH} />
  </svg>
);

/* Botanik çizgi illüstrasyonlar — her ürün için basit, elde çizilmiş hissi veren formlar */
function ProductArt({ kind }) {
  const art = {
    soap: (
      <>
        <rect x="32" y="52" width="56" height="34" rx="9" />
        <ellipse cx="60" cy="69" rx="17" ry="9" />
        <path d="M54 70 C57 65 63 64 67 66 C65 70 59 72 54 70 Z" />
        <circle cx="82" cy="42" r="5" />
        <circle cx="92" cy="33" r="3" />
        <circle cx="73" cy="35" r="2.2" />
      </>
    ),
    lavender: (
      <>
        <rect x="42" y="56" width="26" height="38" rx="6" />
        <path d="M49 56 v-8 h12 v8" />
        <rect x="47" y="40" width="16" height="8" rx="2.5" />
        <path d="M42 75 h26" />
        <path d="M86 94 C86 78 88 66 92 52" />
        <path d="M86 80 C80 76 76 70 77 63 C83 65 87 72 86 80 Z" />
        <circle className="dot" cx="92" cy="50" r="2.6" />
        <circle className="dot" cx="88" cy="44" r="2.6" />
        <circle className="dot" cx="96" cy="44" r="2.6" />
        <circle className="dot" cx="90" cy="38" r="2.6" />
        <circle className="dot" cx="94" cy="32" r="2.6" />
      </>
    ),
    serum: (
      <>
        <rect x="46" y="52" width="24" height="42" rx="6" />
        <path d="M46 72 h24" />
        <rect x="52" y="42" width="12" height="10" rx="2.5" />
        <circle cx="58" cy="34" r="7" />
        <path d="M86 55 C90.5 61.5 93 65.5 93 69 A7.5 7.5 0 1 1 78 69 C78 65.5 81 61.5 86 55 Z" />
      </>
    ),
    cream: (
      <>
        <rect x="40" y="58" width="40" height="32" rx="8" />
        <rect x="37" y="48" width="46" height="12" rx="5" />
        <path d="M60 40 C60 34 62 30 66 26" />
        <path d="M60 37 C54 35 50.5 30.5 51 25 C57 26.5 60.5 31 60 37 Z" />
        <path d="M63 31 C67.5 28 72.5 27.5 76 29.5 C73 33.5 66.5 34 63 31 Z" />
      </>
    ),
    rose: (
      <>
        <rect x="44" y="52" width="30" height="42" rx="7" />
        <rect x="52" y="42" width="14" height="10" rx="3" />
        <path d="M44 71 h30" />
        <circle cx="92" cy="40" r="9" />
        <path d="M92 40 a4.5 4.5 0 1 1 -4.5 -4.5" />
        <path d="M92 49 C90 58 88 63 84 69" />
        <path d="M87 60 C91.5 57.5 97 58.5 100 62 C96 66 89.5 65 87 60 Z" />
      </>
    ),
    balm: (
      <>
        <rect x="42" y="64" width="36" height="22" rx="7" />
        <rect x="39" y="56" width="42" height="10" rx="5" />
        <path d="M84 50 C84 43 88 37 94 33" />
        <path d="M84 46 C79 44 76 40 76 35 C81 36 84 40 84 46 Z" />
        <path d="M88 39 C92 36 96 35 99 36 C97 40.5 91.5 41.5 88 39 Z" />
      </>
    ),
  }[kind];

  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {art}
    </svg>
  );
}

/* Hero arka planındaki narin dal illüstrasyonu */
function Branch() {
  return (
    <svg className="branch" viewBox="0 0 220 260" aria-hidden="true" focusable="false">
      <path d="M28 252 C60 200 92 150 150 96 C176 72 194 48 200 16" />
      <path d="M96 158 C84 148 78 134 80 118 C94 124 102 140 96 158 Z" />
      <path d="M118 134 C130 122 146 118 160 122 C154 138 132 144 118 134 Z" />
      <path d="M148 100 C138 90 134 76 138 62 C151 69 156 87 148 100 Z" />
      <path d="M170 76 C180 66 194 62 206 66 C200 80 180 86 170 76 Z" />
      <path d="M62 214 C50 206 44 192 46 178 C60 183 68 199 62 214 Z" />
      <path d="M78 188 C90 178 104 176 116 182 C108 195 88 198 78 188 Z" />
    </svg>
  );
}

function ProductCard({ product }) {
  return (
    <article className="card reveal">
      <div className="card-art" style={{ "--tint": product.tint }}>
        <ProductArt kind={product.art} />
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <div className="card-meta">
          <span className="price">₺{product.price.toLocaleString("tr-TR")}</span>
          <span className="unit">{product.unit}</span>
        </div>
        <a
          className="wa-btn"
          href={waLink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          <span>WhatsApp&rsquo;tan Sipariş Ver</span>
        </a>
      </div>
    </article>
  );
}

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    // Türkçe büyük harf dönüşümü (i → İ) için belge dili şart;
    // sayfayı saran kabuk lang belirtmemiş olabilir.
    document.documentElement.lang = "tr";
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );
    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Yegane Natural — başa dön">
            <Leaf size={18} aria-hidden="true" />
            <span>Yegane Natural</span>
          </a>
          <nav className="header-nav" aria-label="Site">
            <a href="#urunler">Ürünler</a>
            <a
              className="icon-link"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram: ${INSTAGRAM_HANDLE}`}
            >
              <InstagramIcon />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <Branch />
          <div className="container hero-inner">
            <p className="eyebrow">El Yapımı &bull; Organik &bull; Küçük Parti</p>
            <h1>
              Doğanın saflığı, evinize gelen <em>güzellik</em>.
            </h1>
            <p className="lede">
              Yegane Natural&rsquo;da her ürün; Isparta&rsquo;nın gülünden, lavantasından ve
              sızma zeytinyağından, elde ve küçük partiler halinde hazırlanır.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#urunler">
                Ürünleri İncele
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a
                className="ghost-link"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={16} />
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>
        </section>

        <section className="values" aria-label="Değerlerimiz">
          <div className="container values-grid">
            <div className="value reveal">
              <Leaf aria-hidden="true" />
              <div>
                <h3>%100 Doğal İçerik</h3>
                <p>Paraben, silikon ve yapay koku içermez.</p>
              </div>
            </div>
            <div className="value reveal">
              <HeartHandshake aria-hidden="true" />
              <div>
                <h3>Elde Hazırlanır</h3>
                <p>Küçük partiler; her sipariş taze üretim.</p>
              </div>
            </div>
            <div className="value reveal">
              <Sprout aria-hidden="true" />
              <div>
                <h3>Yerel Hammadde</h3>
                <p>Gül, lavanta ve zeytinyağı yerel üreticiden.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="catalog" id="urunler">
          <div className="container">
            <header className="section-head reveal">
              <p className="eyebrow">Vitrin</p>
              <h2>Doğal Bakım Koleksiyonu</h2>
              <p className="section-note">
                Siparişler WhatsApp üzerinden alınır; kargo Türkiye geneline gönderilir.
              </p>
            </header>
            <div className="grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="story">
          <div className="container story-inner reveal">
            <p className="eyebrow">Hikayemiz</p>
            <blockquote>
              &ldquo;Her kavanoz, her kalıp sabun; mutfağımızdaki bakır kazanda,
              aceleye getirilmeden, tek tek elde hazırlanır.&rdquo;
            </blockquote>
            <p className="signature">&mdash; Yegane, kurucu</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <p className="footer-wordmark">Yegane Natural</p>
            <p>
              Isparta&rsquo;da küçük bir atölyede doğduk. Tariflerimiz aile mirası,
              içeriklerimiz mevsiminde ve yerel üreticiden. Doğadan gelen, elde
              hazırlanan bakım.
            </p>
          </div>
          <div className="footer-links">
            <h3>Bize Ulaşın</h3>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={16} />
              {INSTAGRAM_HANDLE}
            </a>
            <a href={waContact} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} />
              WhatsApp&rsquo;tan Yazın
            </a>
            <p className="footer-place">
              <MapPin size={16} aria-hidden="true" />
              Isparta, Türkiye
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>&copy; 2026 Yegane Natural &middot; El yapımı doğal bakım</p>
          <p>Siparişler yalnızca WhatsApp ve Instagram DM üzerinden alınır.</p>
        </div>
      </footer>
    </div>
  );
}
