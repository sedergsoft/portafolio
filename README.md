# SEDERG · Desarrollo web — Portafolio

Sitio web estático (HTML + CSS + JavaScript, sin build ni dependencias) que ofrece servicios de **desarrollo de sitios web llave en mano**: landing pages, sitios corporativos, tiendas, portales y sistemas a medida.

Inspirado en la estructura y estética de [Feya Studio](https://feyastudio.ru): tipografía Onest, azul `#0b68fd`, azul marino `#051327`, botones tipo píldora, tarjetas redondeadas, carrusel de proyectos, planes de precios, FAQ y formulario de contacto.

## Estructura

```
portafolio/
├── index.html              Página principal (secciones, sprite SVG, JSON-LD, meta OG/Twitter)
├── privacidad.html         Política de privacidad
├── styles.css              Estilos completos y responsive (tokens, componentes, animaciones)
├── script.js               Menú móvil, nav activa, animaciones, carrusel, FAQ, formulario
├── README.md
└── assets/
    ├── favicon.svg         Marca SEDERG (SVG)
    ├── og-sederg.png       Imagen Open Graph 1200×630 (generada)
    ├── og-sederg.svg       Fuente editable de la imagen OG
    └── proyectos/
        ├── gutierrezsurl.png   Captura real del proyecto Gutierrez S.U.R.L.
        ├── sederg-pay.png      Captura real de SEDERG PAY
        ├── sederg-perfil.png   Tarjeta gráfica del perfil técnico (generada)
        └── sederg-perfil.svg   Fuente editable de la tarjeta
```

## Vista previa local

No requiere instalación ni compilación:

- **Opción 1:** abrir `index.html` directamente en el navegador.
- **Opción 2 (recomendada):** servir la carpeta con cualquier servidor estático:

```bash
# Desde la carpeta portafolio/
npx serve .
# o
python -m http.server 8080
```

Luego abrir `http://localhost:8080` (o el puerto que indique la herramienta).

## Secciones de la página

1. **Hero** con propuesta de valor, doble CTA, mockup de navegador y tarjetas flotantes.
2. **Servicios** (6 tarjetas): landing pages, webs corporativas, tiendas online, sistemas a medida, rediseño y SEO/rendimiento.
3. **Estructura que convierte** (5 pasos tipo journey).
4. **Tarifas**: Start desde **$299 USD**, Business desde **$599 USD** (destacado) y Pro desde **$1,190 USD**; 50 % al inicio y 50 % al publicar.
5. **Portafolio** en carrusel con proyectos reales:
   - [Gutierrez S.U.R.L.](https://sedergsoft.github.io/gutierrezsurl/) — sitio en producción.
   - [SEDERG PAY](https://sedergsoft.github.io/SedergPay_oficial/) — demo pública.
   - [Perfil técnico de SEDERG en GitHub](https://github.com/sedergsoft).
6. **Proceso** en 8 pasos.
7. **Contacto** (sección oscura) con formulario que valida en el navegador y abre WhatsApp con el mensaje redactado.
8. **Qué incluye**, **Por qué SEDERG**, stack tecnológico, **FAQ** (acordeón, una respuesta abierta a la vez) y CTA final.
9. **Footer** y **widget flotante de WhatsApp**.

## Formulario de contacto

El sitio no tiene backend ni base de datos. Al enviar el formulario:

1. `script.js` valida nombre, contacto, descripción y consentimiento.
2. Si todo es correcto, compone un mensaje y abre `https://wa.me/5363152212?text=...` en una pestaña nueva (o en la misma si el navegador bloquea la ventana).
3. Si algo falta, muestra errores por campo y enfoca el primer campo con error.

Para cambiar el número de destino, edita la constante `WHATSAPP` en `script.js` y los enlaces `wa.me/...` en `index.html` y `privacidad.html`.

## Datos de contacto y marca

- **Marca:** SEDERG · Desarrollo web
- **Email:** sederg01@gmail.com
- **WhatsApp:** +53 6315 2212 (`https://wa.me/5363152212`)
- **Telegram:** https://t.me/sederg
- **GitHub:** https://github.com/sedergsoft
- **Ubicación:** La Habana, Cuba · trabajo remoto

## Personalización rápida

| Qué cambiar | Dónde |
|---|---|
| Colores, radios, sombras y tipografía | Variables `:root` al inicio de `styles.css` |
| Textos, precios y preguntas frecuentes | `index.html` |
| Planes y enlaces de proyectos | `index.html` (sección `#tarifas` y `#proyectos`) |
| SEO, canonical, Open Graph y JSON-LD | `<head>` de `index.html` (bloque inicial) |
| Número de WhatsApp del formulario | `script.js` y enlaces `wa.me` del HTML |
| Fecha de actualización de privacidad | `privacidad.html` |

> **URLs canónicas:** `index.html` usa `https://sedergsoft.github.io/portafolio/` como URL canónica y base de las etiquetas Open Graph (`og:url`, `og:image`, `twitter:image`). Si publica el sitio en otro dominio o ruta, actualice esas URLs en el `<head>`. Las rutas de assets son relativas y funcionan tanto en la raíz de un dominio como en un subdirectorio.

## Despliegue

Al ser estático, se puede publicar en cualquier hosting:

- **GitHub Pages:** publicar el contenido de `portafolio/` en la rama `gh-pages` o en la carpeta `/docs` del repositorio.
- **Netlify / Vercel / Cloudflare Pages:** subir la carpeta `portafolio` como directorio de salida (sin comando de build).
- **Hosting tradicional:** copiar por FTP/SSH el contenido de `portafolio/` a `public_html`.

La página carga la fuente Onest desde Google Fonts; no hay otras dependencias externas.

## Regenerar imágenes OG y de perfil

Los `.svg` de `assets/` son las fuentes editables de `og-sederg.png` y `assets/proyectos/sederg-perfil.png`. Si edita los SVG, regenere los PNG con `sharp` (disponible en el `node_modules` del proyecto padre):

```bash
# Desde portafolio/ (con sharp instalado en ..)
node -e "
const sharp = require('../node_modules/sharp');
Promise.all([
  sharp('assets/og-sederg.svg', { density: 144 }).resize(1200, 630, { fit: 'cover' }).png().toFile('assets/og-sederg.png'),
  sharp('assets/proyectos/sederg-perfil.svg', { density: 144 }).resize(1200, 630, { fit: 'cover' }).png().toFile('assets/proyectos/sederg-perfil.png')
]).then(() => console.log('ok'));
"
```

## Accesibilidad y rendimiento

- HTML semántico, `lang="es"`, enlace «Saltar al contenido» y foco visible.
- Menú móvil con `aria-expanded`/`aria-label`, cierre con `Escape` y clic fuera.
- Carrusel navegable con teclado (flechas ←/→) cuando hay desbordamiento.
- Soporte de `prefers-reduced-motion`: desactiva animaciones y scroll suave.
- Sin frameworks, sin cookies propias y sin analítica; solo Google Fonts como recurso externo.
- Imágenes con `loading="lazy"` y `decoding="async"` fuera de la primera pantalla.
