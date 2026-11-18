# Arquitectura

Aplicación de una página, renderizada en cliente. React 19 + TypeScript; Vite 7 para desarrollo y compilación; Tailwind CSS 4 mediante `@tailwindcss/vite`. El sistema editorial se define en CSS con tokens, clases de componentes y media queries; Tailwind queda disponible sin mezclar reglas contradictorias.

## Archivos

- `src/App.tsx`: Home, estado de navegación, selección del método y necesidades; componentes Dialog, Contact y Portal.
- `src/content.ts`: pasos, rutas de necesidad, estructuras de casos y borradores editoriales. Primer punto de sustitución de contenidos.
- `src/styles.css`: diseño, responsive, foco y movimiento reducido.
- `src/main.tsx`: entrada React y tipografías locales.
- `public/images/`: logo y retratos optimizados.
- `index.html`: idioma es-MX, título, descripción, metadatos de revisión.

## Secciones

Header → Hero → Tensión → Método → Necesidades → Manifiesto → Casos → Equipo → Legado → Autoridad académica → Seguimiento → Pensamiento → CTA → Footer/legal.

Anclas: inicio, perspectiva, metodo, proteger, experiencia, firma, seguimiento, pensamiento, contacto. No hay enlaces internos a rutas inexistentes. Artículos y perfiles abren ventanas en lugar de fingir páginas completas.

## Interacciones y accesibilidad

`dialog.showModal()` proporciona modalización nativa, foco y bloqueo de navegación al fondo. Se restaura el foco previo y el scroll al desmontar. Escape y botón de cierre disponibles. Selectores son botones nativos dentro de grupos, con `aria-pressed`, paneles `aria-live` y `aria-controls`; se operan con Tab y Enter/Espacio. Formulario con etiquetas, required y validación de email. `details/summary` para los casos. Menú móvil con `aria-expanded` y cierre al navegar.

## Integraciones futuras

Formulario: conectar sólo después de aprobar responsable, aviso de privacidad, campos y destino. Añadir validación en servidor, protección contra abuso y confirmaciones reales.

Seguimiento: sustituir la demo por un enlace verificado al portal del despacho o desarrollar autenticación, autorización por expediente y trazabilidad. No colocar secretos ni expedientes en código cliente.

Contenido: puede migrarse a CMS sin alterar la Home. Para producción con SEO editorial, valorar prerender o generación estática por artículo. Este prototipo no incluye SSR ni un CMS.

## Diagrama de ejecución actual

```mermaid
flowchart TB
  HTML[index.html] --> MAIN[src/main.tsx]
  MAIN --> APP[App]
  MAIN --> FONT[Fuentes locales]
  MAIN --> CSS[styles.css y Tailwind]
  APP --> HOME[Home y secciones]
  APP --> BRAND[BrandLogo y BrandSignature]
  APP --> DIALOG[Dialog]
  DIALOG --> CONTACT[Contact: simulación]
  DIALOG --> PORTAL[Portal: demostración]
  HOME --> DATA[content.ts]
  HOME --> IMAGES[public/images]
```

## Marca y resultados

La Home incluye una banda de trayectoria y resultados y la sección `legado-en-accion`. `BrandLogo` compone las capas del logo; `BrandSignature` controla la repetición de la secuencia. IntersectionObserver activa el reveal; `prefers-reduced-motion` desactiva las animaciones.

## Arquitectura futura propuesta

```mermaid
flowchart LR
  WEB[Web institucional] --> CAPTACION[API de solicitudes]
  CAPTACION --> CRM[Recepción o CRM]
  CMS[CMS con aprobación] --> WEB
  CLIENTE[Cliente] --> PRIVADO[Portal separado]
  PRIVADO --> IDENTIDAD[Proveedor de identidad]
  PRIVADO --> API[API de expedientes]
  API --> PERMISOS[Autorización por expediente]
  PERMISOS --> DB[(Datos privados)]
  PERMISOS --> DOCS[(Documentos privados)]
```

Estos servicios no existen en el código entregado. No se necesita ningún backend para lanzar la Home. Antes de construir un portal nuevo, confirmar si BJG ya cuenta con uno que pueda integrarse.

## Inicio local

Consultar [INSTALACION.md](INSTALACION.md). Desde la raíz: `npm ci`, seguido de `npm run dev`. Para build: `npm run build`. Para servir la compilación: `npm run preview`.
