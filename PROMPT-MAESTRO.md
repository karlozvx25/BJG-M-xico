# PROMPT MAESTRO — Mejoras del sitio BJG México

Este documento es el índice. Cada fase tiene su archivo con instrucciones exactas en `instrucciones/`.
Ejecuta UNA fase por vez, solo cuando se te pida, y al final DETENTE para revisión.

| Fase | Archivo | Qué hace | Cambia lo visual |
| --- | --- | --- | --- |
| 0 | instrucciones/FASE-0-base.md | Git, separar App.tsx en componentes, tokens de movimiento, hook de aparición | NO (el sitio debe verse idéntico) |
| 1 | instrucciones/FASE-1-entrada-hero.md | Pantalla de entrada con el búho, hero con la foto del equipo, H1 con luz de muro, header que se encoge | Sí |
| 2 | instrucciones/FASE-2-reveals.md | Títulos línea por línea, escalonados, flechas en hover | Sí |
| 3 | instrucciones/FASE-3-escenas.md | Método fijo con progreso, Manifiesto palabra por palabra, cifras en latón, Legado dibujado, halo dorado | Sí |
| 4 | instrucciones/FASE-4-contenido.md | Ocultar marcadores [ ], valores, sección La oficina | Sí |
| 5 | instrucciones/FASE-5-contacto-seo.md | Datos de contacto reales, mapa, Schema y Open Graph | Sí |

## Cómo trabajar cada fase
1. Lee GEMINI.md, BRIEF-MAESTRO.md y el archivo de la fase completo ANTES de tocar código.
2. Sigue los pasos en el orden escrito. Copia los fragmentos de código tal cual están (puedes ajustar solo la indentación).
3. Donde dice "copiar tal cual", el JSX se copia carácter por carácter desde el original. No cambies textos, clases ni atributos.
4. Al final, cumple el cierre obligatorio de GEMINI.md (build, capturas, checklist, bitácora, commit, DETENTE).

## Errores que NO debes cometer (vistos en fases anteriores de otros proyectos)
- Cambiar textos "para que suenen mejor". Prohibido.
- Agregar dependencias (GSAP, Framer Motion, Lenis, sharp en package.json). Prohibido.
- Editar `src/styles.css` en lugar de `src/styles/vector.css`. Prohibido.
- Ocultar contenido sin `html.js`, dejando la página en blanco si falla JavaScript.
- Olvidar `prefers-reduced-motion`.
- Hacer más de lo que pide la fase, o empezar la siguiente.
- Usar rutas absolutas del disco en el código. Las imágenes se referencian como `/images/archivo.ext`.
- Dar por terminado sin `npm run build` exitoso.
