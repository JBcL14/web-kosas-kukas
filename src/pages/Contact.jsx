import { useState } from "react";
import useFadeIn from "../hooks/useFadeIn";
import "./Contact.css";

/* ── Icons ── */
const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const CheckCircle = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><polyline points="20 6 9 17 4 12"/>
  </svg>
);

/* ── Contact info items ── */
const contactInfo = [
  {
    icon: <InstagramIcon />,
    label: "Instagram",
    value: "@kosaskukas",
    href: "https://instagram.com/kosaskukas",
    external: true,
  },
  {
    icon: <MailIcon />,
    label: "Email",
    value: "hola@kosaskukas.com",   // ← cambia aquí
    href: "mailto:hola@kosaskukas.com",
    external: false,
  },
  {
    icon: <ClockIcon />,
    label: "Tiempo de respuesta",
    value: "Normalmente en 24-48h",
    href: null,
    external: false,
  },
];

/* ── Form validation ── */
function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = "El nombre es obligatorio";
  if (!fields.email.trim()) {
    errors.email = "El email es obligatorio";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Introduce un email válido";
  }
  if (!fields.subject.trim()) errors.subject = "Indica el asunto";
  if (fields.message.trim().length < 10) errors.message = "El mensaje es demasiado corto";
  return errors;
}

/* ── EmailJS send (configure with your IDs) ── */
const EMAILJS_SERVICE_ID  = "TU_SERVICE_ID";   // ← reemplaza
const EMAILJS_TEMPLATE_ID = "TU_TEMPLATE_ID";  // ← reemplaza
const EMAILJS_PUBLIC_KEY  = "TU_PUBLIC_KEY";   // ← reemplaza

async function sendEmail(fields) {
  // Carga EmailJS dinámicamente si no está ya disponible
  if (!window.emailjs) {
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
    window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  return window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name:    fields.name,
    from_email:   fields.email,
    subject:      fields.subject,
    product_type: fields.productType,
    message:      fields.message,
  });
}

/* ── Contact form ── */
function ContactForm() {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    subject: "",
    productType: "",
    message: "",
  });
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState("idle"); // idle | sending | success | error
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    const newErrors = validate({ ...fields, [name]: fields[name] });
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allErrors = validate(fields);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setTouched({ name: true, email: true, subject: true, message: true });
      return;
    }

    setStatus("sending");
    try {
      await sendEmail(fields);
      setStatus("success");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="form-success">
        <div className="form-success__icon" style={{ color: "var(--wood-dark)" }}>
          <CheckCircle />
        </div>
        <h3 className="display-title form-success__title">¡Mensaje enviado!</h3>
        <p>Gracias por escribirnos. Te contestaremos en las próximas 24-48 horas.</p>
        <button
          className="btn btn--outline"
          onClick={() => { setStatus("idle"); setFields({ name:"",email:"",subject:"",productType:"",message:"" }); setTouched({}); setErrors({}); }}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {/* Row: name + email */}
      <div className="form-row">
        <div className={`form-group${errors.name && touched.name ? " form-group--error" : ""}`}>
          <label htmlFor="name">Nombre *</label>
          <input
            type="text" id="name" name="name"
            placeholder="Tu nombre"
            value={fields.name}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
          />
          {errors.name && touched.name && <span className="form-error">{errors.name}</span>}
        </div>
        <div className={`form-group${errors.email && touched.email ? " form-group--error" : ""}`}>
          <label htmlFor="email">Email *</label>
          <input
            type="email" id="email" name="email"
            placeholder="tu@email.com"
            value={fields.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
          />
          {errors.email && touched.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      {/* Row: subject + type */}
      <div className="form-row">
        <div className={`form-group${errors.subject && touched.subject ? " form-group--error" : ""}`}>
          <label htmlFor="subject">Asunto *</label>
          <input
            type="text" id="subject" name="subject"
            placeholder="¿En qué podemos ayudarte?"
            value={fields.subject}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.subject && touched.subject && <span className="form-error">{errors.subject}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="productType">Tipo de producto</label>
          <select id="productType" name="productType" value={fields.productType} onChange={handleChange}>
            <option value="">— Selecciona (opcional) —</option>
            <option value="navidad">Navidad</option>
            <option value="cumpleanos">Cumpleaños</option>
            <option value="hogar">Hogar & Deco</option>
            <option value="comida">Mesa & Cocina</option>
            <option value="personalizado">Personalizado / A medida</option>
            <option value="otro">Otro</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className={`form-group${errors.message && touched.message ? " form-group--error" : ""}`}>
        <label htmlFor="message">Mensaje *</label>
        <textarea
          id="message" name="message"
          rows={5}
          placeholder="Cuéntanos tu idea, el producto que buscas, medidas, personalización deseada..."
          value={fields.message}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.message && touched.message && <span className="form-error">{errors.message}</span>}
      </div>

      {/* Error global */}
      {status === "error" && (
        <div className="form-alert">
          Ha habido un problema al enviar el mensaje. Intenta contactarnos directamente
          por Instagram o email.
        </div>
      )}

      <button type="submit" className="btn btn--primary contact-submit" disabled={status === "sending"}>
        {status === "sending" ? (
          <span className="contact-submit__spinner" />
        ) : (
          <><SendIcon /> Enviar mensaje</>
        )}
      </button>

      <p className="form-legal">
        Tu información solo se usará para responder a tu consulta. No compartimos datos con terceros.
      </p>
    </form>
  );
}

/* ── Main Contact page ── */
export default function Contact() {
  const heroRef  = useFadeIn(0.05);
  const formRef  = useFadeIn(0.1);

  return (
    <div className="contact-page">
      {/* Header */}
      <div className="contact-hero">
        <div className="container">
          <div ref={heroRef} className="contact-hero__inner fade-in">
            <span className="tag">Contáctanos</span>
            <div className="divider divider--center" />
            <h1 className="display-title contact-hero__title">
              Hablemos de tu próximo proyecto
            </h1>
            <p className="contact-hero__sub">
              Tanto si quieres encargar un producto del catálogo como si tienes
              una idea propia, estamos aquí para ayudarte a hacerla realidad.
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <section className="section contact-main">
        <div className="container">
          <div ref={formRef} className="contact-grid fade-in">
            {/* Sidebar */}
            <aside className="contact-sidebar">
              <h2 className="contact-sidebar__title">¿Cómo contactarnos?</h2>
              <p className="contact-sidebar__body">
                Puedes escribirnos a través del formulario, por Instagram o directamente
                por email. Respondemos en menos de 48 horas.
              </p>

              <div className="contact-info-list">
                {contactInfo.map((item) => (
                  <div key={item.label} className="contact-info-item">
                    <div className="contact-info-icon">{item.icon}</div>
                    <div>
                      <div className="contact-info-label">{item.label}</div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="contact-info-value"
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="contact-info-value">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Instagram CTA */}
              <a
                href="https://instagram.com/kosaskukas"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-ig-card"
              >
                <div className="contact-ig-card__icon"><InstagramIcon /></div>
                <div>
                  <div className="contact-ig-card__title">Síguenos en Instagram</div>
                  <div className="contact-ig-card__sub">Ve nuestras últimas creaciones</div>
                </div>
              </a>

              {/* Process steps */}
              <div className="contact-process">
                <h3 className="contact-process__title">¿Cómo funciona?</h3>
                {[
                  { n: "01", text: "Cuéntanos tu idea o elige un producto del catálogo" },
                  { n: "02", text: "Te enviamos presupuesto personalizado sin compromiso" },
                  { n: "03", text: "Fabricamos tu pieza única con cuidado artesanal" },
                  { n: "04", text: "Te la enviamos o puedes recogerla personalmente" },
                ].map((step) => (
                  <div key={step.n} className="contact-step">
                    <span className="contact-step__n">{step.n}</span>
                    <span className="contact-step__text">{step.text}</span>
                  </div>
                ))}
              </div>
            </aside>

            {/* Form panel */}
            <div className="contact-form-panel">
              <h2 className="contact-form-panel__title">Envíanos un mensaje</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
