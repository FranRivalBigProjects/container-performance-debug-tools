/* ==========================================================
   Tema funerario: sobrio, cálido y digno
   Pégalo en Apariencia > Personalizar > CSS adicional
   (o en el style.css de tu tema hijo).
   ========================================================== */

@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Source+Sans+3:wght@400;600&display=swap');

:root {
  /* Paleta con valor simbólico */
  --azul-noche: #1F2A3C;      /* serenidad, solemnidad */
  --marfil: #F5F0E6;          /* paz, luz */
  --marfil-sombra: #EDEAE4;   /* fondo neutro para fotos */
  --dorado: #B08D57;          /* dignidad, legado */
  --dorado-oscuro: #8F6F3F;   /* dorado con contraste para texto */
  --salvia: #7D8F7A;          /* renovación, descanso */
  --piedra: #8A8D91;          /* permanencia, memoria */
  --vino: #5E2B35;            /* respeto, duelo (muy puntual) */
  --lavanda: #9A93A8;         /* consuelo, recuerdo */

  --texto: #2B3140;
  --texto-suave: #5C6270;
  --linea: rgba(31, 42, 60, 0.14);

  --fuente-titulos: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --fuente-texto: 'Source Sans 3', 'Helvetica Neue', Arial, sans-serif;

  --ancho-lectura: 68ch;
  --radio: 3px;
}

/* ---------- Base ---------- */
html { scroll-behavior: smooth; }

body {
  background: var(--marfil);
  color: var(--texto);
  font-family: var(--fuente-texto);
  font-size: 17px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

p, li { max-width: var(--ancho-lectura); }

h1, h2, h3, h4 {
  font-family: var(--fuente-titulos);
  color: var(--azul-noche);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.005em;
}

h1 { font-size: clamp(2.3rem, 5vw, 3.6rem); }
h2 { font-size: clamp(1.8rem, 3.4vw, 2.5rem); }
h3 { font-size: 1.55rem; }

/* Línea dorada breve bajo los títulos de sección */
h2::after {
  content: '';
  display: block;
  width: 56px;
  height: 2px;
  margin-top: 0.7rem;
  background: var(--dorado);
}
.text-center h2::after,
h2.has-text-align-center::after { margin-left: auto; margin-right: auto; }

a {
  color: var(--azul-noche);
  text-decoration-color: var(--dorado);
  text-underline-offset: 3px;
  transition: color 0.2s ease;
}
a:hover { color: var(--vino); }

/* ---------- Cabecera y navegación ---------- */
header, .site-header {
  background: var(--azul-noche);
  color: var(--marfil);
  border-bottom: 2px solid var(--dorado);
}

.site-header a,
header nav a,
.main-navigation a {
  color: var(--marfil);
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.site-header a:hover,
header nav a:hover,
.main-navigation a:hover,
.main-navigation .current-menu-item > a { color: var(--dorado); }

.site-title, .site-title a {
  font-family: var(--fuente-titulos);
  font-size: 1.7rem;
  color: var(--marfil);
}

/* ---------- Portada (hero) ---------- */
.hero, .wp-block-cover {
  background-color: var(--azul-noche);
  color: var(--marfil);
}
.hero h1, .wp-block-cover h1, .wp-block-cover h2 { color: var(--marfil); }
.hero p, .wp-block-cover p { color: #E4DFD3; font-size: 1.15rem; }

/* ---------- Botones ---------- */
.button, button, input[type='submit'],
.wp-block-button__link,
.woocommerce a.button, .woocommerce button.button {
  background: var(--dorado);
  color: #fff;
  border: 1px solid var(--dorado);
  border-radius: var(--radio);
  padding: 0.8em 1.8em;
  font-family: var(--fuente-texto);
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.button:hover, button:hover, input[type='submit']:hover,
.wp-block-button__link:hover,
.woocommerce a.button:hover, .woocommerce button.button:hover {
  background: var(--dorado-oscuro);
  border-color: var(--dorado-oscuro);
  color: #fff;
}

/* Botón secundario (contorno) */
.button--secundario,
.is-style-outline .wp-block-button__link {
  background: transparent;
  color: var(--azul-noche);
  border: 1px solid var(--azul-noche);
}
.button--secundario:hover,
.is-style-outline .wp-block-button__link:hover {
  background: var(--azul-noche);
  color: var(--marfil);
}

/* ---------- Secciones ---------- */
.section, .wp-block-group { padding-block: clamp(3rem, 7vw, 6rem); }

.section--oscura {
  background: var(--azul-noche);
  color: var(--marfil);
}
.section--oscura h2, .section--oscura h3 { color: var(--marfil); }

.section--neutra { background: var(--marfil-sombra); }

/* ---------- Colección de ataúdes ---------- */
.coleccion,
.woocommerce ul.products {
  background: var(--marfil-sombra);
}

.coleccion-item,
.woocommerce ul.products li.product {
  background: var(--marfil);
  border: 1px solid var(--linea);
  border-radius: var(--radio);
  padding: 1.2rem 1.2rem 1.6rem;
  text-align: center;
  transition: border-color 0.2s ease;
}

.coleccion-item:hover,
.woocommerce ul.products li.product:hover { border-color: var(--dorado); }

.coleccion-item img,
.woocommerce ul.products li.product img {
  width: 100%;
  height: auto;
  border-radius: var(--radio);
  margin-bottom: 1rem;
}

.coleccion-item h3,
.woocommerce-loop-product__title {
  font-family: var(--fuente-titulos);
  color: var(--azul-noche);
  font-size: 1.4rem;
}

.coleccion-item .precio,
.woocommerce ul.products li.product .price {
  color: var(--dorado-oscuro);
  font-weight: 600;
  font-size: 1.05rem;
}

/* Etiquetas de acabado: madera, metal, etc. */
.etiqueta {
  display: inline-block;
  padding: 0.15em 0.8em;
  border: 1px solid var(--salvia);
  border-radius: 999px;
  color: var(--salvia);
  font-size: 0.85rem;
}

/* ---------- Formularios (contacto) ---------- */
input[type='text'], input[type='email'], input[type='tel'],
textarea, select {
  width: 100%;
  background: #fff;
  border: 1px solid var(--linea);
  border-radius: var(--radio);
  padding: 0.75em 1em;
  color: var(--texto);
  font-family: var(--fuente-texto);
}

input:focus, textarea:focus, select:focus {
  outline: 2px solid var(--lavanda);
  outline-offset: 1px;
  border-color: var(--lavanda);
}

/* Foco visible para teclado */
a:focus-visible, button:focus-visible {
  outline: 2px solid var(--dorado);
  outline-offset: 3px;
}

/* ---------- Citas / mensajes de consuelo ---------- */
blockquote {
  margin: 2rem 0;
  padding: 0.4rem 0 0.4rem 1.5rem;
  border-left: 2px solid var(--lavanda);
  font-family: var(--fuente-titulos);
  font-size: 1.4rem;
  color: var(--azul-noche);
}

/* ---------- Pie de página ---------- */
footer, .site-footer {
  background: var(--azul-noche);
  color: #CFCABD;
  border-top: 2px solid var(--dorado);
  padding-block: 3rem;
}
footer a, .site-footer a { color: var(--marfil); }
footer a:hover, .site-footer a:hover { color: var(--dorado); }
footer h3, .site-footer h3 { color: var(--marfil); }

/* ---------- Móvil ---------- */
@media (max-width: 640px) {
  body { font-size: 16px; }
  .button, button, input[type='submit'], .wp-block-button__link {
    width: 100%;
    text-align: center;
  }
}

/* ---------- Accesibilidad ---------- */
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; scroll-behavior: auto !important; }
}
