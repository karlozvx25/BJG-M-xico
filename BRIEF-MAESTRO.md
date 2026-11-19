# BJG México — Brief maestro (Vector Inside · 19-nov-2026)

## Qué es
Sitio de Bufete Jurídico Guadarrama México (despacho matriz en Toluca, desde 1979).
Repositorio: https://github.com/karlozvx25/BJG-M-xico (rama main = la entrega original del 18-nov-2026).
Trabajamos en la rama local `mejoras-vector`. Stack: Vite 7 + React 19 + TypeScript, una sola página.

## Objetivo de esta etapa
Conservar la estructura, los textos y el diseño editorial actuales, y agregar:
1. Un sistema de movimiento sobrio (entrada con el búho, titulares que se revelan, escenas guiadas por el scroll).
2. La identidad de "casa matriz": foto real del equipo, Toluca, valores, la oficina.
3. Datos reales de contacto y SEO local.

## Decisiones tomadas (no cambiarlas)
- Paleta: se queda la del repo. Navy `#0B1720`, dorado `#C8A165`, marfil `#F4F1E9`, carbón `#141616`, verde gris `#E5E6DF`. Nuevo: nogal `#5A3E2B`, SOLO en la sección "La oficina".
- Tipografía: se queda Playfair Display (titulares) + Inter (texto). NO usar DM Serif.
- Sin banderas, sin iconografía de EE. UU., sin balanzas ni mazos.
- No se usan: modelos 3D, videos de fondo, cursor personalizado, scroll suave que secuestre la rueda (nada de Lenis ni scroll-jacking), GSAP, Framer Motion.
- Movimiento solo con CSS + IntersectionObserver + requestAnimationFrame cuando la fase lo indique.

## Tokens de movimiento (src/styles/motion.css, se crean en Fase 0)
- `--motion-fast: 180ms` hover de flechas y botones.
- `--motion-ui: 240ms` header, estados de interfaz.
- `--motion-section: 700ms` apariciones de bloques.
- `--motion-cinematic: 1100ms` luz de muro, líneas que se dibujan.
- `--ease-enter: cubic-bezier(.16,1,.3,1)` entradas.
- `--ease-ui: cubic-bezier(.2,.8,.2,1)` interfaz.

## Gestos (uno protagonista por sección)
- "Luz de muro": barrido dorado de izquierda a derecha con máscara. SOLO en la entrada (búho) y el H1 del hero.
- "Línea que sube": cada línea de un h2 sube desde abajo dentro de una máscara. En todos los h2 de sección.
- Escalonado: los elementos de una rejilla aparecen uno tras otro (90 ms entre cada uno).
- Escenas con scroll: Método BJG (fijo con progreso), Manifiesto (palabra por palabra).
- Placa de latón: cifras con textura de latón y un brillo que barre una vez.

## Datos reales confirmados
- Dirección: Jesús González Ortega #213, Col. Ferrocarriles Nacionales, Toluca, Edo. Méx., C.P. 50070.
- Teléfonos: (722) 214-1515 · (722) 214-0006.
- Correo: contacto@juridicoguadarrama.com
- Valores: Lealtad, Confianza, Honestidad.
- Desde 1979.

## Recursos externos (solo se COPIAN, nunca se editan)
- `../JGuadarramaMex/web/public/img/hero-equipo.webp` (foto del equipo, escritorio).
- `../JGuadarramaMex/web/public/img/hero-equipo-mobile.webp` (foto del equipo, móvil).
- `../JGuadarramaMex/web/public/buho-dorado.png` (emblema del búho; fondo dorado cuadrado: se muestra recortado en círculo).
- `../JGuadarramaMex/assets/referencias/placa-dorada.png` (textura de latón).
- `../JGuadarramaMex/assets/fotos/` (fotos originales de la oficina).
