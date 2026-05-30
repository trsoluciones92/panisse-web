# Panisse ptica Lugo
## Sitio web oficial

[![GitHub Pages Deploy](https://github.com/panisseoptica/panisse-web/actions/workflows/deploy.yml/badge.svg)](https://github.com/panisseoptica/panisse-web/actions/workflows/deploy.yml)

ptica boutique en Lugo. Salud visual, estilo y asesora personalizada desde 2010.

### Stack tcnico

- HTML semntico con JSON-LD + Open Graph
- CSS vanilla con variables, animaciones y glassmorphism
- JavaScript vanilla (0 dependencias)
- GitHub Pages para hosting
- Google Tag Manager + GA4 + Google Ads + Meta Pixel (placeholders)

### Estructura

```
panisse/
  index.html              # Home
  pages/
    seleccion-gafas.html  # Catlogo (112 productos)
    magazine.html         # Blog
    aviso-legal.html      # Aviso legal
    privacidad.html       # Privacidad
    cookies.html          # Cookies
    accesibilidad.html    # Accesibilidad
  css/
    tokens.css            # Variables de diseo
    base.css              # Reset y base
    layout.css            # Layout y header/footer
    components.css        # Componentes y animaciones
    responsive.css        # Media queries
  js/
    main.js               # Todo el comportamiento
  assets/
    products-webp/        # 112 imgenes de producto WebP
    local-webp/           # Imgenes locales WebP
    brand/                # Logo y favicon
  sitemap.xml
  robots.txt
  .htaccess
```

### Antes de publicar

1. Sustituir `GTM-XXXXX`, `G-XXXXXXXXXX`, `AW-XXXXXXXXX`, `123456789012345` por tus IDs reales
2. Completar datos fiscales en aviso-legal.html
3. Conectar redes sociales (URLs reales)
4. Verificar SEO en Google Search Console

### Despliegue automtico

Cada push a `main` despliega automticamente en GitHub Pages mediante GitHub Actions.

---

Panisse ptica Lugo &mdash; 2010-2026
