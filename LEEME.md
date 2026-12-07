# Vantier — sitio bilingüe (ES/EN)

## Estructura
- `/` → español (es-MX) · `/en/` → inglés. Cada idioma tiene su propia URL, canonical y etiquetas hreflang (así Google indexa las dos versiones).
- `assets/` → CSS, JS e imágenes WebP optimizadas (fotos reales de Tequila, Chapala y Guadalajara).
- `robots.txt`, `sitemap.xml` (con hreflang), `site.webmanifest`, favicons, `404.html`, `aviso-de-privacidad.html`.
- `_headers` → caché de 1 año para assets y cabeceras de seguridad (Cloudflare Pages).

## Publicar en Cloudflare Pages
1. Workers & Pages → tu proyecto → Create deployment → sube el contenido de esta carpeta (no la carpeta contenedora).
2. Dominio personalizado: vantier.com.mx. Crea una regla de redirección 301 de `www.vantier.com.mx/*` a `https://vantier.com.mx/$1`.

## Después de publicar (orden de impacto)
1. **Google Business Profile** “Vantier Movilidad Corporativa” — categoría “Servicio de transporte” / “Servicio de chofer”, área de servicio Guadalajara y Chapala, sitio web y WhatsApp. Es lo que más clientes locales trae.
2. **Pedir reseñas** a cada cliente satisfecho (enlace corto de reseñas de Google). Cuando haya reseñas reales, agrégalas donde dice `<!-- RESEÑAS -->` en `index.html`.
3. **Google Search Console**: verificar el dominio (DNS en Cloudflare) y enviar `https://vantier.com.mx/sitemap.xml`. Repetir en Bing Webmaster Tools.
4. **Google Analytics 4**: descomenta el bloque en el `<head>` de ambas páginas y pon tu ID. El sitio ya envía los eventos `whatsapp_click`, `phone_click`, `email_click` y `generate_lead` (formulario). Marca `generate_lead` y `whatsapp_click` como conversiones.
5. Directorios: TripAdvisor (tours), hoteles y wedding planners de GDL/Ajijic, grupos de expatriados de Ajijic en Facebook.

## Editar textos
Los dos HTML se generaron desde una sola plantilla. Para cambios pequeños, edita `index.html` y `en/index.html` directamente (recuerda cambiar ambos idiomas).
