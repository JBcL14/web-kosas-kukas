import { useState, useCallback, useEffect } from "react";
import "./ImageCarousel.css";

const PlaceholderIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21"/>
  </svg>
);

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

/**
 * ImageCarousel
 * @param {string[]} images - array of image src strings
 * @param {string}   alt    - alt text base for images
 * @param {boolean}  large  - use large mode (for product detail)
 */
export default function ImageCarousel({ images = [], alt = "", large = false }) {
  const [current, setCurrent] = useState(0);

  // Reset when images change (e.g. navigating between products)
  useEffect(() => { setCurrent(0); }, [images]);

  const prev = useCallback(() =>
    setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);

  const next = useCallback(() =>
    setCurrent((c) => (c + 1) % images.length), [images.length]);

  // Keyboard nav for large mode
  useEffect(() => {
    if (!large) return;
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [large, prev, next]);

  const hasImages = images.length > 0;

  return (
    <div className={`carousel${large ? " carousel--large" : ""}`}>
      {/* Main image */}
      <div className="carousel__main">
        {hasImages ? (
          <img
            src={images[current]}
            alt={`${alt} ${current + 1}`}
            className="carousel__img"
            onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
          />
        ) : null}
        <div className="img-placeholder" style={{ display: hasImages ? "none" : "flex" }}>
          <PlaceholderIcon />
          <span>Foto próximamente</span>
        </div>

        {/* Arrows */}
        {images.length > 1 && (
          <>
            <button className="carousel__arrow carousel__arrow--left" onClick={prev} aria-label="Imagen anterior">
              <ChevronLeft />
            </button>
            <button className="carousel__arrow carousel__arrow--right" onClick={next} aria-label="Imagen siguiente">
              <ChevronRight />
            </button>
          </>
        )}

        {/* Counter badge */}
        {images.length > 1 && (
          <span className="carousel__counter">{current + 1} / {images.length}</span>
        )}
      </div>

      {/* Thumbnails (large mode only) */}
      {large && images.length > 1 && (
        <div className="carousel__thumbs">
          {images.map((src, i) => (
            <button
              key={i}
              className={`carousel__thumb${i === current ? " carousel__thumb--active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Ver imagen ${i + 1}`}
            >
              <img src={src} alt={`${alt} miniatura ${i + 1}`} />
              <div className="img-placeholder" />
            </button>
          ))}
        </div>
      )}

      {/* Dots (small mode) */}
      {!large && images.length > 1 && (
        <div className="carousel__dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`carousel__dot${i === current ? " carousel__dot--active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Ir a imagen ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
