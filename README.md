# Kosas Kukas — Web Frontend

Web oficial de **Kosas Kukas**, negocio artesanal de productos creados con cortadora láser.

## Stack tecnológico

- **React 18** + **Vite** — Framework y bundler
- **React Router v6** — Navegación entre páginas
- **EmailJS** — Envío del formulario de contacto sin backend
- CSS vanilla modular por componente

---

## Estructura del proyecto

```
kosas-kukas/
├── public/
│   └── favicon.svg
│   └── img/                    ← (crea esta carpeta para las imágenes)
│       ├── navidad/
│       ├── cumpleanos/
│       ├── hogar/
│       ├── comida/
│       └── personalizado/
├── src/
│   ├── data/
│   │   └── products.js         ← ⭐ Edita aquí los productos
│   ├── components/
│   │   ├── Navbar.jsx + .css
│   │   ├── Footer.jsx + .css
│   │   ├── ImageCarousel.jsx + .css
│   │   ├── ProductCard.jsx + .css
│   │   └── ScrollToTop.jsx + .css
│   ├── pages/
│   │   ├── Home.jsx + .css
│   │   ├── ProductDetail.jsx + .css
│   │   └── Contact.jsx + .css
│   ├── hooks/
│   │   └── useFadeIn.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               ← Tokens de diseño globales
├── index.html
├── vite.config.js
└── package.json
```

---

## Instalación y arranque

```bash
cd kosas-kukas
npm install
npm run dev
```

La web estará disponible en `http://localhost:5173`

### Build para producción

```bash
npm run build
# Los ficheros quedan en /dist — sube ese contenido a tu hosting
```

---

## Añadir fotos de productos

### Opción A: Imágenes locales (sencilla)

1. Crea la carpeta `public/img/` con subcarpetas por categoría
2. Copia tus fotos a cada subcarpeta
3. En `src/data/products.js`, actualiza el array `images` de cada producto:

```js
images: [
  "/img/navidad/arbol-01.jpg",
  "/img/navidad/arbol-02.jpg",
],
```

### Opción B: Google Drive (próximamente)

Para usar URLs de Google Drive:

1. Sube la imagen a Google Drive
2. Compártela públicamente ("Cualquier persona con el enlace puede ver")
3. Obtén el ID del fichero de la URL: `https://drive.google.com/file/d/**ID_AQUÍ**/view`
4. Usa esta URL en `products.js`:

```js
images: [
  "https://drive.google.com/thumbnail?id=TU_FILE_ID&sz=w800",
],
```

---

## Configurar el formulario de contacto (EmailJS)

El formulario usa [EmailJS](https://www.emailjs.com/) — envía emails desde el frontend sin servidor.

### Pasos:

1. Crea una cuenta gratuita en [emailjs.com](https://www.emailjs.com)
2. Crea un **Email Service** (Gmail, Outlook, etc.) → obtén el `Service ID`
3. Crea un **Email Template** con estas variables:
   - `{{from_name}}` — Nombre del remitente
   - `{{from_email}}` — Email del remitente
   - `{{subject}}` — Asunto
   - `{{product_type}}` — Tipo de producto
   - `{{message}}` — Mensaje
4. Copia tu **Public Key** del dashboard de EmailJS
5. En `src/pages/Contact.jsx`, sustituye estas constantes:

```js
const EMAILJS_SERVICE_ID  = "TU_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "TU_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "TU_PUBLIC_KEY";
```

El plan gratuito de EmailJS permite **200 emails/mes**, suficiente para empezar.

---

## Añadir o editar productos

Todo el catálogo está en `src/data/products.js`. Sigue la estructura:

```js
{
  id: "cat-001",           // Identificador único (cat = categoría)
  category: "navidad",     // navidad | cumpleanos | hogar | comida | personalizado
  name: "Nombre del producto",
  shortDesc: "Descripción corta para la tarjeta",
  description: "Descripción larga para la página de detalle",
  price: "desde 12€",
  materials: "Madera de haya 3mm",
  sizes: ["15cm", "25cm"],
  images: ["/img/categoria/foto.jpg"],
  featured: true,          // ¿Aparece en "Destacados"?
}
```

---

## Personalizar el diseño

Los colores y tipografías principales están en `src/index.css` como variables CSS:

```css
--cream:      #FBF7F0;   /* Fondo principal */
--wood:       #B8804A;   /* Color madera */
--copper:     #C0703F;   /* Acento cobre */
--charcoal:   #2C2420;   /* Texto oscuro */
```

---

## Próximos pasos previstos

- [ ] Pasarela de pago (Stripe / PayPal)
- [ ] Integración con Google Drive para imágenes
- [ ] Panel de administración para gestionar productos
- [ ] SEO mejorado con meta tags por producto
