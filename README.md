# Turismo Bova · sitio web

Sitio web de **Turismo Bova** (Transportes TurismoBova E.I.R.L.), empresa de transporte de personal, turístico y escolar con base en Trujillo, Perú.

**En producción:** [turismobova.com](https://turismobova.com)

![Página de inicio de turismobova.com](docs/inicio.jpg)

## Qué incluye

- **Página de inicio** con servicios, cobertura, flota, paquetes, testimonios, preguntas frecuentes y contacto.
- **Una página por servicio:** personal, turístico, escolar y minero. Las cuatro comparten una misma plantilla.
- **Cotización por WhatsApp.** El formulario arma el mensaje y abre el chat. No hay backend propio y el formulario no guarda datos.
- **SEO técnico:** metadatos por página y Open Graph, datos estructurados `LocalBusiness` y `WebSite`, y `sitemap.xml` y `robots.txt` generados en el build.
- **Accesibilidad:** enlace para saltar al contenido. Con `prefers-reduced-motion`, el carrusel y el titular dejan de rotar y los contadores muestran la cifra final sin contar.
- **Sitio estático.** `next build` exporta HTML, CSS y JavaScript a `out/`, listo para cualquier hosting.

## Tecnologías

| Parte | Herramienta |
|---|---|
| Framework | Next.js 15 (App Router, exportación estática) |
| Interfaz | React 19 y TypeScript |
| Estilos | Tailwind CSS 4 |
| Animación | Motion |
| Tipografía | Geist, cargada con `next/font` |

## Estructura

```text
app/               rutas: inicio, nosotros, contacto, paquetes para colegios, políticas y los cuatro servicios
components/        secciones de la página y plantilla de servicio
lib/constants.ts   datos compartidos: servicios, flota, clientes, testimonios, preguntas y contacto
public/            logotipos e imágenes
```

## Cómo ejecutarlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # genera el sitio estático en out/
```

## Autor

Diseño y desarrollo: [Fabricio Obando](https://github.com/Federjj).

## Derechos

El código se publica como muestra de trabajo; no se concede licencia para reutilizarlo. El nombre Turismo Bova, sus logotipos y las imágenes de `public/` pertenecen a la empresa o a sus respectivos titulares.

---

## English

Website of **Turismo Bova** (Transportes TurismoBova E.I.R.L.), a staff, tourist and school transport company based in Trujillo, Peru. Live at [turismobova.com](https://turismobova.com).

- **Home page** with services, coverage, fleet, packages, testimonials, FAQ and contact.
- **One page per service** (staff, tourist, school and mining-site transport), all four sharing one template.
- **Quotes over WhatsApp.** The form builds the message and opens the chat. There is no custom backend and the form stores nothing.
- **Technical SEO:** per-page metadata and Open Graph, `LocalBusiness` and `WebSite` structured data, and `sitemap.xml` and `robots.txt` generated at build time.
- **Accessibility:** skip-to-content link. With `prefers-reduced-motion`, the slider and the headline stop rotating and the counters show their final value without counting up.
- **Static site.** `next build` exports HTML, CSS and JavaScript to `out/`, ready for any host.

Built with Next.js 15 (App Router, static export), React 19, TypeScript, Tailwind CSS 4 and Motion, with the Geist typeface loaded through `next/font`.

It needs Node.js 20 or later: `npm install`, then `npm run dev` for development or `npm run build` for the static export. The folder layout is described under *Estructura* above.

Design and development: [Fabricio Obando](https://github.com/Federjj). The code is published as a work sample and no license is granted to reuse it. The Turismo Bova name, its logos and the images in `public/` belong to the company or to their respective owners.
