import { Link } from "react-router-dom";
import "./Footer.css";

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const LaserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <polyline points="23 7 13 7 10 22"/>
    <path d="M3 3l3 4"/>
    <path d="M10 3l-1 4"/>
    <path d="M17 3l-3 4"/>
    <path d="M7 13l3-6"/>
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-script">Kosas</span>
              <span className="footer__logo-bold">Kukas</span>
            </div>
            <p className="footer__tagline">
              Creaciones únicas hechas con amor y cortadora láser. Cada pieza, una historia.
            </p>
            <a
              href="https://instagram.com/kosaskukas"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__ig-btn"
            >
              <InstagramIcon />
              @kosaskukas
            </a>
          </div>

          {/* Nav links */}
          <div className="footer__col">
            <h4 className="footer__heading">Navegación</h4>
            <ul className="footer__links">
              <li><Link to="/">Inicio</Link></li>
              <li><a href="/#productos">Productos</a></li>
              <li><a href="/#nosotros">Sobre nosotros</a></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer__col">
            <h4 className="footer__heading">Categorías</h4>
            <ul className="footer__links">
              <li><a href="/#productos">Navidad</a></li>
              <li><a href="/#productos">Cumpleaños</a></li>
              <li><a href="/#productos">Hogar & Deco</a></li>
              <li><a href="/#productos">Mesa & Cocina</a></li>
              <li><a href="/#productos">Personalizados</a></li>
            </ul>
          </div>

          {/* Contact mini */}
          <div className="footer__col">
            <h4 className="footer__heading">¿Tienes una idea?</h4>
            <p className="footer__text">
              Cuéntanoslo y lo hacemos realidad. Trabajamos con diseños personalizados.
            </p>
            <Link to="/contacto" className="btn btn--outline footer__cta">
              Escríbenos
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Kosas Kukas. Todos los derechos reservados.
          </p>
          <p className="footer__made">
            <LaserIcon />
            Hecho con láser y mucho cariño
          </p>
        </div>
      </div>
    </footer>
  );
}
