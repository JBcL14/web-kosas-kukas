// ============================================================
// DATOS DE PRODUCTOS - KOSAS KUKAS
// Edita aquí para añadir, quitar o modificar productos.
// Las imágenes serán rutas locales o URLs (Google Drive, etc.)
// ============================================================

export const categories = [
  { id: "navidad", label: "Navidad", icon: "🎄" },
  { id: "cumpleanos", label: "Cumpleaños", icon: "🎂" },
  { id: "hogar", label: "Hogar & Deco", icon: "🏠" },
  { id: "comida", label: "Mesa & Cocina", icon: "🍽️" },
  { id: "personalizado", label: "Personalizados", icon: "✨" },
];

export const products = [
  // ── NAVIDAD ──────────────────────────────────────────────
  {
    id: "nav-001",
    category: "navidad",
    name: "Árbol de Navidad Calado",
    shortDesc: "Árbol decorativo con diseño calado, perfecto para centros de mesa.",
    description:
      "Elegante árbol navideño cortado en madera de haya con intrincados calados geométricos. Disponible en varios tamaños. Ideal como centro de mesa o decoración de estantería. Puedes personalizarlo con el nombre de tu familia.",
    price: "desde 12€",
    materials: "Madera de haya 3mm",
    sizes: ["15cm", "25cm", "40cm"],
    images: [
      "/img/navidad/arbol-01.jpg",
      "/img/navidad/arbol-02.jpg",
      "/img/navidad/arbol-03.jpg",
    ],
    featured: true,
  },
  {
    id: "nav-002",
    category: "navidad",
    name: "Adornos Personalizados",
    shortDesc: "Bolas y colgantes con nombres y fechas grabados al láser.",
    description:
      "Adornos navideños únicos grabados con el nombre, año o mensaje que quieras. Fabricados en madera o metacrilato. Perfectos como regalo o para decorar tu árbol con un toque personal.",
    price: "desde 5€/ud",
    materials: "Madera o Metacrilato",
    sizes: ["7cm", "10cm"],
    images: [
      "/img/navidad/adornos-01.jpg",
      "/img/navidad/adornos-02.jpg",
    ],
    featured: true,
  },
  {
    id: "nav-003",
    category: "navidad",
    name: "Calendario de Adviento",
    shortDesc: "24 cajitas numeradas para llenar de sorpresas.",
    description:
      "Calendario de adviento modular con 24 cajitas numeradas cortadas en madera. Cada cajita se ensambla sin pegamento. Personaliza con tu nombre o un mensaje especial en la tapa.",
    price: "desde 35€",
    materials: "Madera de chopo 3mm",
    sizes: ["Estándar"],
    images: [
      "/img/navidad/adviento-01.jpg",
      "/img/navidad/adviento-02.jpg",
    ],
    featured: false,
  },

  // ── CUMPLEAÑOS ───────────────────────────────────────────
  {
    id: "cum-001",
    category: "cumpleanos",
    name: "Topper de Tarta",
    shortDesc: "Número o nombre personalizado para coronar tu tarta.",
    description:
      "Topper de tarta cortado en madera o metacrilato con el número de años, nombre o mensaje. Con palillo integrado para clavarlo directamente. También disponible en versión acrílico espejo dorado o plateado.",
    price: "desde 8€",
    materials: "Madera / Metacrilato espejo",
    sizes: ["10cm", "15cm", "20cm"],
    images: [
      "/img/cumpleanos/topper-01.jpg",
      "/img/cumpleanos/topper-02.jpg",
      "/img/cumpleanos/topper-03.jpg",
    ],
    featured: true,
  },
  {
    id: "cum-002",
    category: "cumpleanos",
    name: "Caja Regalo Personalizada",
    shortDesc: "Caja de madera con nombre grabado, perfecta para regalar.",
    description:
      "Caja regalo ensamblable en madera de haya con tapa grabada al láser. Puedes añadir nombre, fecha o dedicatoria. Ideal para joyería, detalles o cualquier regalo especial.",
    price: "desde 14€",
    materials: "Madera de haya 4mm",
    sizes: ["10x10", "15x10", "20x15"],
    images: [
      "/img/cumpleanos/caja-01.jpg",
      "/img/cumpleanos/caja-02.jpg",
    ],
    featured: true,
  },
  {
    id: "cum-003",
    category: "cumpleanos",
    name: "Cartel de Photocall",
    shortDesc: "Marco y carteles para photocall de cumpleaños.",
    description:
      "Letras y carteles decorativos para montar un photocall en casa. Disponibles en distintos diseños: marco personalizado, globos de madera, letras gigantes. Perfecto para celebraciones de todas las edades.",
    price: "desde 20€",
    materials: "Madera de chopo 4mm",
    sizes: ["Personalizado"],
    images: [
      "/img/cumpleanos/photocall-01.jpg",
      "/img/cumpleanos/photocall-02.jpg",
    ],
    featured: false,
  },

  // ── HOGAR ────────────────────────────────────────────────
  {
    id: "hog-001",
    category: "hogar",
    name: "Letrero de Bienvenida",
    shortDesc: "Placa de madera con tu apellido o mensaje para la entrada.",
    description:
      "Letrero decorativo para la puerta o entrada de casa. Personalizable con el apellido familiar, un mensaje o un diseño a elegir. Acabado natural o tintado en varios colores.",
    price: "desde 18€",
    materials: "Madera de haya 6mm",
    sizes: ["20x10cm", "30x12cm"],
    images: [
      "/img/hogar/letrero-01.jpg",
      "/img/hogar/letrero-02.jpg",
    ],
    featured: true,
  },
  {
    id: "hog-002",
    category: "hogar",
    name: "Organizador de Escritorio",
    shortDesc: "Set modular para tener tu escritorio siempre ordenado.",
    description:
      "Set de organizadores de escritorio ensamblables en madera. Portaplumas, bandeja de documentos, soporte para tablet y más. Diseño limpio y elegante que combina con cualquier decoración.",
    price: "desde 22€",
    materials: "Madera de chopo 4mm",
    sizes: ["Kit básico", "Kit completo"],
    images: [
      "/img/hogar/organizador-01.jpg",
      "/img/hogar/organizador-02.jpg",
    ],
    featured: false,
  },

  // ── MESA & COCINA ────────────────────────────────────────
  {
    id: "mes-001",
    category: "comida",
    name: "Tabla de Cortar Grabada",
    shortDesc: "Tabla de cocina con grabado personalizado, perfecta para regalar.",
    description:
      "Tabla de madera de bambú o haya con grabado láser personalizado. Ideal como regalo de boda, cumpleaños o aniversario. Puedes añadir nombres, fechas o un diseño exclusivo.",
    price: "desde 20€",
    materials: "Bambú o Haya",
    sizes: ["25x15cm", "35x20cm"],
    images: [
      "/img/comida/tabla-01.jpg",
      "/img/comida/tabla-02.jpg",
    ],
    featured: true,
  },
  {
    id: "mes-002",
    category: "comida",
    name: "Porta Servilletas",
    shortDesc: "Diseño floral calado para vestir tu mesa.",
    description:
      "Porta servilletas de mesa con elegante diseño calado floral o geométrico. En madera de haya o metacrilato. Da un toque diferente a tus comidas y cenas especiales.",
    price: "desde 10€",
    materials: "Madera de haya 3mm",
    sizes: ["Estándar"],
    images: [
      "/img/comida/servilletas-01.jpg",
    ],
    featured: false,
  },
  {
    id: "mes-003",
    category: "comida",
    name: "Marcadores de Copa",
    shortDesc: "Identifica cada copa de una forma original y divertida.",
    description:
      "Marcadores de copa personalizados con nombres o iconos para que cada invitado identifique su copa. Set de 6 o 12 unidades. Ideales para bodas, fiestas o cenas especiales.",
    price: "desde 9€/set",
    materials: "Madera de haya 2mm",
    sizes: ["Set 6ud", "Set 12ud"],
    images: [
      "/img/comida/marcadores-01.jpg",
      "/img/comida/marcadores-02.jpg",
    ],
    featured: true,
  },

  // ── PERSONALIZADO ────────────────────────────────────────
  {
    id: "per-001",
    category: "personalizado",
    name: "Diseño a Medida",
    shortDesc: "¿Tienes una idea? La hacemos realidad con la cortadora láser.",
    description:
      "Si tienes en mente algo especial que no encuentras en nuestra tienda, cuéntanoslo. Trabajamos contigo para crear un diseño completamente personalizado, ajustado a tus medidas, materiales y presupuesto.",
    price: "Consultar",
    materials: "A elegir",
    sizes: ["A medida"],
    images: [
      "/img/personalizado/custom-01.jpg",
      "/img/personalizado/custom-02.jpg",
    ],
    featured: true,
  },
];

export const getFeaturedProducts = () => products.filter((p) => p.featured);
export const getProductsByCategory = (catId) =>
  products.filter((p) => p.category === catId);
export const getProductById = (id) => products.find((p) => p.id === id);
