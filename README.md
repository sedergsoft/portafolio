# SedergSoft · Software studio — Portafolio

Sitio web estático (HTML + CSS + JavaScript, sin build ni dependencias) que ofrece servicios de **desarrollo de sitios web llave en mano**: landing pages, sitios corporativos, tiendas, portales y sistemas a medida.

Inspirado en la estructura y estética de [Feya Studio](https://feyastudio.ru): tipografía Onest, paleta azul eléctrico `#2563eb` → violeta `#7c3aed` → cian `#0891b2`, azul marino `#0b1220`, botones tipo píldora, tarjetas redondeadas con glassmorphism, carrusel de proyectos, planes de precios, FAQ, sección de IA y asistente conversacional.

## Estructura

```
portafolio/
├── index.html              Página principal (secciones, sprite SVG, JSON-LD, meta OG/Twitter)
├── privacidad.html         Política de privacidad
├── styles.css              Estilos completos y responsive (tokens, componentes, animaciones)
├── script.js               Menú móvil, nav activa, animaciones, carrusel, FAQ, formulario
├── i18n.js                 Traducciones ES/EN/RU, detección de idioma por IP y chatbot
├── ESTRATEGIA-PROMOCION.md Precios competitivos, programa fundador y plan de promoción
├── README.md
└── assets/
    ├── favicon.svg         Marca SedergSoft (SVG)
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
2. **Servicios** (6 tarjetas): landing pages, webs corporativas, catálogos y tiendas, rediseño y migración, SEO técnico y mantenimiento.
3. **Estructura que convierte** (5 pasos tipo journey).
4. **Tarifas**: Start desde **$490 USD** (≈12 h), Business desde **$990 USD** (≈25 h, destacado) y Pro desde **$1,990 USD** (≈50 h); 50 % al inicio y 50 % al publicar, 5 % de descuento con pago completo. Incluye el **Programa fundador** (primeros 10 proyectos con dominio gratis y un mes de Care), el plan recurrente **Care a $39/mes** y el bloque «Método de cálculo» con la fórmula, la tarifa base y las referencias.
5. **Portafolio** en carrusel con proyectos reales:
   - [Gutierrez S.U.R.L.](https://sedergsoft.github.io/gutierrezsurl/) — sitio en producción.
   - [SEDERG PAY](https://sedergsoft.github.io/SedergPay_oficial/) — demo pública.
   - [Perfil técnico de SedergSoft en GitHub](https://github.com/sedergsoft).
6. **Proceso** en 8 pasos.
7. **Contacto** (sección oscura) con formulario que valida en el navegador y abre WhatsApp con el mensaje redactado.
8. **Qué incluye**, **Por qué SedergSoft**, stack tecnológico, **FAQ** (acordeón, una respuesta abierta a la vez) y CTA final.
9. **Footer** y **widget flotante de WhatsApp**.

## Precios: cómo se calculan

Los precios publicados no son una tarifa fija de catálogo: salen de una estimación bottom-up por tareas. El modelo que se muestra en la web es:

| Plan | Alcance base | Horas estimadas | Precio (USD) |
|---|---|---:|---:|
| Start | Landing de 1 página, hasta 6 bloques | ≈12 h | 490 |
| Business | Web corporativa de hasta 6 páginas | ≈25 h | 990 |
| Pro | Catálogo o tienda de hasta 30 productos | ≈50 h | 1,990 |
| Custom | Sistemas, integraciones y automatizaciones | A cotizar | desde 3,500 |

`Precio = horas estimadas × $40/h`

Las horas incluyen descubrimiento, estructura, diseño UI, desarrollo, SEO técnico, pruebas y publicación. La tarifa base de **$40/h** queda por debajo del rango habitual de agencias ($50–100/h) y cerca de la mediana de EE. UU. ($45.85/h, BLS). El resultado se contrasta con métodos formales de estimación —function points (IFPUG / ISO/IEC 20926), use case points y COCOMO II— y con benchmarks de mercado (GoodFirms 2026). El presupuesto se cierra por escrito tras el brief con un margen de estimación de ±15 %; dominio y hosting se pagan aparte al proveedor.

**Promoción y recurrencia:** los primeros 10 proyectos incluyen dominio gratis el primer año y un mes de Care; el plan **Care** cuesta **$39/mes** (actualizaciones, backups, monitoreo y 1 h de cambios). El pago completo tiene 5 % de descuento. La estrategia completa —segmentos, canales, guiones, calendario y KPIs— está en [`ESTRATEGIA-PROMOCION.md`](ESTRATEGIA-PROMOCION.md).

Las cifras viven en dos sitios que deben mantenerse sincronizados:

- `index.html`: tarjetas de precios, bloque de promoción, Care, método, FAQ, metadatos y JSON-LD.
- `i18n.js`: `META`, claves `pr.*`, respuestas del chatbot y `FAQ` en ES/EN/RU.

## Idiomas y detección por IP

La interfaz está disponible en **español, inglés y ruso**. El idioma se resuelve así:

1. Si el visitante eligió un idioma manualmente, se usa el valor guardado en `localStorage` (`sederg-lang`). Esa preferencia manda siempre.
2. Si no hay preferencia guardada, se muestra de inmediato el idioma de `navigator.language` (`es*` → `es`, `ru*` → `ru`, cualquier otro → `en`) para evitar un destello en otro idioma.
3. En paralelo se consulta el país de la IP con `https://get.geojs.io/v1/ip/country.json` (CORS abierto, sin clave, timeout de 2.5 s). Países hispanohablantes → `es`; países con ruso oficial o de uso empresarial amplio (RU, BY, KZ, KG, UZ, TJ, TM, AM, AZ, MD) → `ru`; resto → `en`.
4. El resultado de la IP se aplica solo si el visitante no ha elegido idioma mientras tanto. Si la consulta falla o tarda demasiado, queda el idioma de `navigator.language`.

La detección automática **no** se guarda en `localStorage`; solo se persiste cuando el usuario pulsa una opción del selector. El aviso de esta consulta externa está en `privacidad.html`.

## Chatbot

El asistente es una base de conocimiento por reglas, sin IA ni backend. Las respuestas están en `i18n.js` (`chatAnswer`), los accesos rápidos en `CHAT_CHIPS` y la interfaz en `initChat()`. Reconoce saludos, precios, objeciones de precio, plazos, servicios, contenido incluido, pagos, inicio del proyecto, contacto, tecnología, ubicación, mantenimiento, tiendas/landing y agradecimientos. Si no reconoce la pregunta, ofrece WhatsApp y Telegram. Para añadir una intención, agrega una rama antes del `return null` y una entrada en los tres idiomas.

## Formulario de contacto

El sitio no tiene backend ni base de datos. Al enviar el formulario:

1. `script.js` valida nombre, contacto, descripción y consentimiento.
2. Si todo es correcto, compone un mensaje y abre `https://wa.me/79855091219?text=...` en una pestaña nueva (o en la misma si el navegador bloquea la ventana).
3. Si algo falta, muestra errores por campo y enfoca el primer campo con error.

Para cambiar el número de destino, edita la constante `WHATSAPP` en `script.js` y los enlaces `wa.me/...` en `index.html` y `privacidad.html`.

## Datos de contacto y marca

- **Marca:** SedergSoft · Software studio
- **Email:** sederg01@gmail.com
- **WhatsApp:** +7 985 509-12-19 (`https://wa.me/79855091219`)
- **Telegram:** https://t.me/sederg
- **GitHub:** https://github.com/sedergsoft
- **Ubicación:** La Habana, Cuba · trabajo remoto

## Personalización rápida

| Qué cambiar | Dónde |
|---|---|
| Colores, radios, sombras y tipografía | Variables `:root` al inicio de `styles.css` |
| Traducciones, texto del chatbot y FAQ | `i18n.js` |
| Precios visibles, planes y enlaces de proyectos | `index.html` (secciones `#tarifas` y `#proyectos`) |
| Programa fundador, plan Care y textos promocionales | `index.html` y claves `pr.promo.*` / `pr.care.*` en `i18n.js` |
| Estrategia comercial, canales y guiones | `ESTRATEGIA-PROMOCION.md` |
| SEO, canonical, Open Graph y JSON-LD | `<head>` de `index.html` (bloque inicial) |
| Número de WhatsApp del formulario | `script.js` y enlaces `wa.me` del HTML |
| Países que activan cada idioma | `ES_COUNTRIES` y `RU_COUNTRIES` en `i18n.js` |
| Fecha de actualización de privacidad | `privacidad.html` |

> **URLs canónicas:** `index.html` usa `https://sedergsoft.dev/` como URL canónica y base de las etiquetas Open Graph (`og:url`, `og:image`, `twitter:image`). Si publica el sitio en otro dominio o ruta, actualice esas URLs en el `<head>`. Las rutas de assets son relativas y funcionan tanto en la raíz de un dominio como en un subdirectorio.

## Despliegue

Al ser estático, se puede publicar en cualquier hosting:

- **GitHub Pages (producción):** el repositorio `sedergsoft/portafolio` publica la raíz de la rama `main` en <https://sedergsoft.dev/>. Un `git push` a `main` dispara el redespliegue.
- **Netlify / Vercel / Cloudflare Pages:** subir la carpeta `portafolio` como directorio de salida (sin comando de build).
- **Hosting tradicional:** copiar por FTP/SSH el contenido de `portafolio/` a `public_html`.

La página carga la fuente Onest desde Google Fonts y consulta GeoJS para el idioma inicial; no hay otras dependencias externas ni proceso de build.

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

- HTML semántico, `lang` dinámico (`es`/`en`/`ru`), enlace «Saltar al contenido» y foco visible.
- Menú móvil con `aria-expanded`/`aria-label`, cierre con `Escape` y clic fuera.
- Carrusel navegable con teclado (flechas ←/→) cuando hay desbordamiento.
- Soporte de `prefers-reduced-motion`: desactiva animaciones y scroll suave.
- Sin frameworks, sin cookies propias y sin analítica. Recursos externos: Google Fonts y la consulta de país a GeoJS.
- Imágenes con `loading="lazy"` y `decoding="async"` fuera de la primera pantalla.
