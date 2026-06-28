import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/#productos" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [location]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleAnchorClick = (e, href) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      setOpen(false);
      const id = href.replace("/#", "");
      if (location.pathname !== "/") {
        window.location.href = href;
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
        <div className="navbar__inner container">
          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="Kosas Kukas - Inicio">
            <span className="navbar__logo-script">Kosas</span>
            <span className="navbar__logo-bold">Kukas</span>
          </Link>

          {/* Desktop links */}
          <nav className="navbar__links" aria-label="Navegación principal">
            {navLinks.map((link) => (
              link.href.startsWith("/#")
                ? <a
                    key={link.label}
                    href={link.href}
                    className="navbar__link"
                    onClick={(e) => handleAnchorClick(e, link.href)}
                  >{link.label}</a>
                : <Link
                    key={link.label}
                    to={link.href}
                    className={`navbar__link${location.pathname === link.href ? " navbar__link--active" : ""}`}
                  >{link.label}</Link>
            ))}
          </nav>

          {/* Instagram CTA */}
          <div className="navbar__actions">
            <a
              href="https://instagram.com/kosaskukas"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__ig"
              aria-label="Instagram de Kosas Kukas"
            >
              <InstagramIcon />
              <span>Instagram</span>
            </a>

            {/* Mobile hamburger */}
            <button
              className="navbar__burger"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div className={`mobile-menu${open ? " mobile-menu--open" : ""}`} aria-hidden={!open}>
        <nav className="mobile-menu__links">
          {navLinks.map((link) => (
            link.href.startsWith("/#")
              ? <a
                  key={link.label}
                  href={link.href}
                  className="mobile-menu__link"
                  onClick={(e) => handleAnchorClick(e, link.href)}
                >{link.label}</a>
              : <Link
                  key={link.label}
                  to={link.href}
                  className="mobile-menu__link"
                >{link.label}</Link>
          ))}
          <a
            href="https://instagram.com/kosaskukas"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-menu__ig"
          >
            <InstagramIcon /> Síguenos en Instagram
          </a>
        </nav>
      </div>
    </>
  );
}
