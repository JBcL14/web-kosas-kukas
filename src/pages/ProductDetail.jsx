import { useParams, Link, useNavigate } from "react-router-dom";
import ImageCarousel from "../components/ImageCarousel";
import ProductCard from "../components/ProductCard";
import useFadeIn from "../hooks/useFadeIn";
import { getProductById, getProductsByCategory, categories } from "../data/products";
import "./ProductDetail.css";

const BackIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);

const MessageIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const contentRef = useFadeIn(0.05);
  const relatedRef = useFadeIn();

  if (!product) {
    return (
      <div className="not-found">
        <div className="container">
          <h1 className="display-title">Producto no encontrado</h1>
          <p>Este producto no existe o ha sido retirado.</p>
          <Link to="/" className="btn btn--primary">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.category);

  // Related products: same category, exclude current
  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="product-detail">
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <button className="breadcrumb-back" onClick={() => navigate(-1)}>
            <BackIcon /> Volver
          </button>
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link to="/">Inicio</Link>
            <span className="breadcrumb__sep">›</span>
            <a href="/#productos">Productos</a>
            <span className="breadcrumb__sep">›</span>
            {category && <span>{category.icon} {category.label}</span>}
            <span className="breadcrumb__sep">›</span>
            <span className="breadcrumb__current">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main content */}
      <section className="section product-detail__main">
        <div className="container">
          <div ref={contentRef} className="product-detail__grid fade-in">
            {/* Left: large carousel */}
            <div className="product-detail__gallery">
              <ImageCarousel
                images={product.images}
                alt={product.name}
                large={true}
              />
            </div>

            {/* Right: info panel */}
            <div className="product-detail__info">
              {/* Category tag */}
              {category && (
                <span className="tag product-detail__cat">
                  {category.icon} {category.label}
                </span>
              )}

              <h1 className="display-title product-detail__title">
                {product.name}
              </h1>

              {/* Price */}
              <div className="product-detail__price-row">
                <span className="product-detail__price">{product.price}</span>
                <span className="product-detail__price-note">IVA incluido · Envío consultable</span>
              </div>

              <div className="divider" />

              {/* Description */}
              <p className="product-detail__desc">{product.description}</p>

              {/* Specs */}
              <div className="product-detail__specs">
                <div className="product-detail__spec">
                  <span className="product-detail__spec-label">Material</span>
                  <span className="product-detail__spec-value">{product.materials}</span>
                </div>
                <div className="product-detail__spec">
                  <span className="product-detail__spec-label">Tamaños disponibles</span>
                  <div className="size-pills">
                    {product.sizes.map((s) => (
                      <span key={s} className="size-pill">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Perks */}
              <ul className="product-detail__perks">
                {[
                  "Personalización con nombre o fecha",
                  "Fabricación artesanal en España",
                  "Envío cuidadoso con embalaje protegido",
                  "Disponible en diferentes acabados",
                ].map((perk) => (
                  <li key={perk}>
                    <span className="perk-check"><CheckIcon /></span>
                    {perk}
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="product-detail__actions">
                <Link to="/contacto" className="btn btn--primary product-detail__cta">
                  <MessageIcon /> Consultar o encargar
                </Link>
                <a
                  href="https://instagram.com/kosaskukas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <InstagramIcon /> Ver en Instagram
                </a>
              </div>

              {/* Note */}
              <p className="product-detail__note">
                ¿Quieres algo diferente? Este producto también es personalizable.
                Escríbenos y lo hacemos a tu medida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="section product-detail__related">
          <div className="container">
            <div ref={relatedRef} className="fade-in">
              <h2 className="display-title product-detail__related-title">
                También te puede gustar
              </h2>
              <div className="related-grid">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
