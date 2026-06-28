import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import useFadeIn from "../hooks/useFadeIn";
import { categories, getFeaturedProducts, getProductsByCategory } from "../data/products";
import "./Home.css";

/* ── SVG Icons ── */
const LaserIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <polyline points="23 7 13 7 10 22"/><path d="M3 3l3 4"/><path d="M10 3l-1 4"/><path d="M17 3l-3 4"/><path d="M7 13l3-6"/>
  </svg>
);
const HeartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const StarIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

/* ── Placeholders for hero mosaic ── */
const MosaicPlaceholder = ({ className, label }) => (
  <div className={`mosaic__item ${className}`}>
    <div className="img-placeholder">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
      <span>{label}</span>
    </div>
  </div>
);

/* ── Feature card ── */
function FeatureCard({ icon, title, desc }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="feature-card fade-in">
      <div className="feature-card__icon">{icon}</div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__desc">{desc}</p>
    </div>
  );
}

/* ── Products section ── */
function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useFadeIn();

  const displayProducts =
    activeCategory === "all"
      ? getFeaturedProducts()
      : getProductsByCategory(activeCategory);

  return (
    <section id="productos" className="section products-section">
      <div className="container">
        <div ref={ref} className="section-header fade-in">
          <span className="tag">Nuestros productos</span>
          <div className="divider divider--center" />
          <h2 className="display-title section-header__title">
            Creaciones para cada momento
          </h2>
          <p className="section-header__sub">
            Piezas únicas cortadas y grabadas con láser. Cada producto es fabricado
            a mano con materiales cuidadosamente seleccionados.
          </p>
        </div>

        {/* Category filters */}
        <div className="category-filters">
          <button
            className={`category-btn${activeCategory === "all" ? " category-btn--active" : ""}`}
            onClick={() => setActiveCategory("all")}
          >
            ✨ Destacados
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-btn${activeCategory === cat.id ? " category-btn--active" : ""}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        {displayProducts.length > 0 ? (
          <div className="products-grid">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="products-empty">
            <p>Próximamente más productos en esta categoría.</p>
            <Link to="/contacto" className="btn btn--outline">Haz un encargo personalizado</Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── About section ── */
function AboutSection() {
  const ref = useFadeIn();
  return (
    <section id="nosotros" className="section about-section">
      <div className="container">
        <div ref={ref} className="about-grid fade-in">
          {/* Image collage */}
          <div className="about-collage">
            <div className="about-collage__main img-placeholder">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>Foto del taller</span>
            </div>
            <div className="about-collage__sm about-collage__sm1 img-placeholder">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>Proceso</span>
            </div>
            <div className="about-collage__sm about-collage__sm2 img-placeholder">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>Detalles</span>
            </div>
          </div>

          {/* Text */}
          <div className="about-text">
            <span className="tag">Sobre nosotros</span>
            <div className="divider" />
            <h2 className="display-title about-text__title">
              Creamos con pasión, cortamos con precisión
            </h2>
            <p className="about-text__body">
              Kosas Kukas nació de la fascinación por transformar materiales simples
              en objetos llenos de significado. Con nuestra cortadora láser, convertimos
              madera, metacrilato y otros materiales en piezas únicas que cuentan historias.
            </p>
            <p className="about-text__body">
              Cada producto está diseñado y fabricado con cuidado, desde el primer boceto
              hasta el acabado final. Nos encanta especialmente crear piezas personalizadas
              que hacen que cada regalo sea verdaderamente especial.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat__number">100%</span>
                <span className="about-stat__label">Artesanal</span>
              </div>
              <div className="about-stat">
                <span className="about-stat__number">∞</span>
                <span className="about-stat__label">Posibilidades</span>
              </div>
              <div className="about-stat">
                <span className="about-stat__number">1</span>
                <span className="about-stat__label">Pieza única</span>
              </div>
            </div>
            <a
              href="https://instagram.com/kosaskukas"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <InstagramIcon /> Síguenos en Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CTA Banner ── */
function CTABanner() {
  const ref = useFadeIn();
  return (
    <section className="cta-banner">
      <div className="container">
        <div ref={ref} className="cta-banner__inner fade-in">
          <h2 className="display-title cta-banner__title">
            ¿Tienes una idea en mente?
          </h2>
          <p className="cta-banner__sub">
            Cuéntanoslo y lo hacemos realidad. Diseñamos y fabricamos piezas a medida
            para particulares y empresas.
          </p>
          <div className="cta-banner__actions">
            <Link to="/contacto" className="btn btn--primary">Solicitar presupuesto</Link>
            <a
              href="https://instagram.com/kosaskukas"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              style={{ color: "#fff", borderColor: "rgba(255,255,255,0.35)" }}
            >
              <InstagramIcon /> Ver más en Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Main Home ── */
export default function Home() {
  const heroRef = useFadeIn(0.05);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="container">
          <div className="hero__layout">
            {/* Left: text */}
            <div ref={heroRef} className="hero__content fade-in">
              <div className="hero__eyebrow">
                <span className="tag">Cortadora láser artesanal</span>
              </div>
              <h1 className="display-title hero__title">
                Objetos únicos{" "}
                <span className="hero__title-accent">hechos con láser</span>
                {" "}y mucho cariño
              </h1>
              <p className="hero__desc">
                Creamos piezas de madera y metacrilato cortadas y grabadas al láser.
                Regalos originales, decoración especial y productos personalizados para
                cada momento de tu vida.
              </p>
              <div className="hero__actions">
                <a href="#productos" className="btn btn--primary">Ver productos</a>
                <Link to="/contacto" className="btn btn--outline">Pedir personalizado</Link>
              </div>

              {/* Social proof mini */}
              <div className="hero__trust">
                <div className="hero__trust-avatars">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="hero__trust-avatar" style={{ background: `hsl(${i*40 + 20},40%,75%)` }} />
                  ))}
                </div>
                <span>Cientos de clientes satisfechos</span>
              </div>
            </div>

            {/* Right: mosaic */}
            <div className="hero__mosaic mosaic">
              <MosaicPlaceholder className="mosaic__item--a" label="Producto estrella" />
              <MosaicPlaceholder className="mosaic__item--b" label="Detalle láser" />
              <MosaicPlaceholder className="mosaic__item--c" label="En proceso" />
              <MosaicPlaceholder className="mosaic__item--d" label="Acabado" />
            </div>
          </div>
        </div>

        {/* Decorative grain */}
        <div className="hero__grain" aria-hidden="true" />
      </section>

      {/* ── FEATURES ── */}
      <section className="section features-section">
        <div className="container">
          <div className="features-grid">
            <FeatureCard
              icon={<LaserIcon />}
              title="Precisión láser"
              desc="Cada pieza cortada y grabada con milimétrica precisión para garantizar un acabado perfecto."
            />
            <FeatureCard
              icon={<HeartIcon />}
              title="Hecho con amor"
              desc="Detrás de cada producto hay horas de diseño y un cuidado artesanal en cada detalle."
            />
            <FeatureCard
              icon={<StarIcon />}
              title="Totalmente personalizable"
              desc="Nombres, fechas, frases o diseños propios. Cada pieza puede ser única para ti."
            />
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <ProductsSection />

      {/* ── ABOUT ── */}
      <AboutSection />

      {/* ── CTA ── */}
      <CTABanner />
    </>
  );
}
