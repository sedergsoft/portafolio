# SedergSoft · Portafolio

Sitio web de [SedergSoft](https://sedergsoft.dev/) (software studio) construido con **Astro 5**, **React**, **Tailwind CSS v4** y componentes de **shadcn/ui** (Radix).

## Lo que incluye

- Sitio estático bilingüe/trilingüe **ES / EN / RU** con detección inicial por país (GeoJS) y selector manual.
- Secciones: servicios, IA aplicada, tarifas, proyectos, proceso, FAQ y contacto.
- Asistente local (isla React + shadcn Dialog) con respuestas basadas en el conocimiento del estudio.
- Formulario de contacto que compone el mensaje y lo abre en WhatsApp (sin backend).
- Paleta de marca **rojo + cian** y logo SVG propio.
- SEO técnico: metadatos OG/Twitter, canonical, JSON-LD, sitemap y `robots.txt`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
```

## Estructura

```text
public/                 # assets estáticos (logo, OG, proyectos, robots)
src/
  components/site/      # islas React: selector de idioma, FAQ, chat, formulario
  components/ui/        # componentes shadcn/ui
  data/faq.json         # contenido del FAQ (ES/EN/RU)
  layouts/Base.astro    # layout base + metadatos
  pages/                # index.astro, privacidad.astro
  scripts/i18n.js       # diccionario y lógica de idioma
  scripts/site.js       # comportamiento UI (header, reveal, carrusel)
  styles/global.css     # tokens Tailwind/shadcn + tema rojo/cian
  styles/site.css       # estilos de las secciones
astro.config.mjs
```

## Contacto (fuente de verdad)

- WhatsApp: [+7 985 509-12-19](https://wa.me/79855091219)
- Email: [sederg01@gmail.com](mailto:sederg01@gmail.com)
- Telegram: [@sederg](https://t.me/sederg)
- GitHub: [sedergsoft](https://github.com/sedergsoft)

## Despliegue

El workflow `.github/workflows/deploy.yml` publica `dist/` en GitHub Pages al hacer push a `main`.

1. En GitHub: **Settings → Pages → Source = GitHub Actions**.
2. El dominio configurado en `astro.config.mjs` es `https://sedergsoft.dev` con `base: '/'`.
3. Para servir en `https://sedergsoft.github.io/portafolio/` (sin dominio propio) compila con `ASTRO_BASE=/portafolio`.

> Nota: `sedergsoft.dev` debe estar registrado y con DNS apuntando a GitHub Pages antes de configurar el dominio personalizado. Mientras tanto, no añadas `public/CNAME`.
