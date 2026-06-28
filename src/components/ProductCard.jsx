import { Link } from "react-router-dom";
import ImageCarousel from "./ImageCarousel";
import { categories } from "../data/products";
import "./ProductCard.css";

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

export default function ProductCard({ product }) {
  const category = categories.find((c) => c.id === product.category);

  return (
    <Link to={`/producto/${product.id}`} className="product-card" tabIndex={0}>
      {/* Image carousel */}
      <div className="product-card__img-wrapper">
        <ImageCarousel images={product.images} alt={product.name} />
      </div>

      {/* Info */}
      <div className="product-card__info">
        {category && (
          <span className="tag product-card__cat">
            {category.icon} {category.label}
          </span>
        )}
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.shortDesc}</p>
        <div className="product-card__footer">
          <span className="product-card__price">{product.price}</span>
          <span className="product-card__cta">
            Ver más <ArrowIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}
