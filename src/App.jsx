import { useEffect, useRef } from "react";
import { Leaf, Microscope, ScrollText, ArrowDown, MapPin } from "lucide-react";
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

/* Ürün illüstrasyonları — amber şişe estetiğinde, ince çizgisel formlar */
function ProductArt({ kind }) {
  const art = {
    /* damlalıklı amber şişe + babchi yaprağı ve tohumları */
    bakuchiol: (
      <>
        <rect x="46" y="46" width="28" height="48" rx="7" />
        <rect x="52" y="34" width="16" height="12" rx="3" />
        <path d="M60 52 v20" />
        <path d="M60 76 C62 79 63.5 81 63.5 83 A3.5 3.5 0 1 1 56.5 83 C56.5 81 58 79 60 76 Z" />
        <path d="M46 66 h28" />
        <path d="M90 78 C84 74 81 68 82 61 C89 63 92 70 90 78 Z" />
        <path d="M90 78 C90 68 92 58 96 50" />
        <circle className="dot" cx="86" cy="46" r="2.2" />
        <circle className="dot" cx="93" cy="42" r="2.2" />
      </>
    ),
    /* amber şişe + portakal dilimi */
    vitc: (
      <>
        <rect x="42" y="48" width="26" height="46" rx="7" />
        <rect x="48" y="36" width="14" height="12" rx="3" />
        <path d="M42 69 h26" />
        <circle cx="90" cy="42" r="13" />
        <path d="M90 29 v26 M77 42 h26 M80.8 32.8 l18.4 18.4 M99.2 32.8 l-18.4 18.4" />
      </>
    ),
    /* merhem kavanozu + aynısefa (calendula) çiçeği */
    salve: (
      <>
        <rect x="40" y="60" width="40" height="30" rx="8" />
        <rect x="37" y="50" width="46" height="12" rx="5" />
        <circle cx="92" cy="34" r="4" />
        <circle className="dot" cx="101" cy="34" r="2.7" />
        <circle className="dot" cx="98.4" cy="40.4" r="2.7" />
        <circle className="dot" cx="92" cy="43" r="2.7" />
        <circle className="dot" cx="85.6" cy="40.4" r="2.7" />
        <circle className="dot" cx="83" cy="34" r="2.7" />
        <circle className="dot" cx="85.6" cy="27.6" r="2.7" />
        <circle className="dot" cx="92" cy="25" r="2.7" />
        <circle className="dot" cx="98.4" cy="27.6" r="2.7" />
      </>
    ),
    /* krem tüpü + güneş */
    spf: (
      <>
        <rect x="44" y="50" width="28" height="42" rx="6" />
        <rect x="49" y="42" width="18" height="8" rx="3" />
        <path d="M44 70 h28" />
        <circle cx="92" cy="36" r="8" />
        <path d="M92 24 v-5 M92 48 v5 M80 36 h-5 M104 36 h5 M83.5 27.5 l-3.5 -3.5 M100.5 44.5 l3.5 3.5 M100.5 27.5 l3.5 -3.5 M83.5 44.5 l-3.5 3.5" />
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
            <p className="eyebrow">Holistik Aromaterapi &bull; Temiz İçerik &bull; Dermokozmetik</p>
            <h1>
              Bitkilerin gücü, mühendislik uzmanlığıyla <em>cildinizde</em>.
            </h1>
            <p className="lede">
              Gıda mühendisi formülleriyle hazırlanan, Sağlık Bakanlığı bildirimli
              holistik aromaterapi ve doğal bakım ürünleri.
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

        <section className="values" aria-label="Neden Yegane Natural">
          <div className="container values-grid">
            <div className="value reveal">
              <Leaf aria-hidden="true" />
              <div>
                <h3>Temiz İçerik</h3>
                <p>Paraben, silikon ve yapay koku içermez.</p>
              </div>
            </div>
            <div className="value reveal">
              <Microscope aria-hidden="true" />
              <div>
                <h3>Uzman Formül</h3>
                <p>Gıda mühendisi tarafından özenle geliştirilir.</p>
              </div>
            </div>
            <div className="value reveal">
              <ScrollText aria-hidden="true" />
              <div>
                <h3>Güvenilir Bakım</h3>
                <p>Tüm ürünlerimiz Sağlık Bakanlığı bildirimlidir.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="catalog" id="urunler">
          <div className="container">
            <header className="section-head reveal">
              <p className="eyebrow">Ürünler</p>
              <h2>Bitkisel Aktif Bakım</h2>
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
            <p className="eyebrow">Yaklaşımımız</p>
            <blockquote>
              &ldquo;Her formül; bitkinin gücünü, gıda mühendisliğinin ölçülülüğü ve
              holistik aromaterapinin dengesiyle buluşturur.&rdquo;
            </blockquote>
            <p className="signature">&mdash; Yegane, Gıda Mühendisi &amp; Kurucu</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <p className="footer-wordmark">Yegane Natural</p>
            <p>
              Holistik aromaterapi yaklaşımıyla, gıda mühendisi formülleriyle
              geliştirilen ve Sağlık Bakanlığı bildirimli doğal bakım ürünleri
              üretiyoruz. Temiz içerik, şeffaf üretim.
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
          <p>&copy; 2026 Yegane Natural &middot; Doğal dermokozmetik</p>
          <p>Siparişler yalnızca WhatsApp ve Instagram DM üzerinden alınır.</p>
        </div>
      </footer>
    </div>
  );
}
