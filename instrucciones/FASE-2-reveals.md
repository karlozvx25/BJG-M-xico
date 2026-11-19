# FASE 2 — Títulos línea por línea, escalonados y flechas

Requisito: Fase 1 aprobada. Rama `mejoras-vector`.

## Paso 2.1 — Componente RevealTitle
Crea `src/components/RevealTitle.tsx` con EXACTAMENTE este contenido:

```tsx
import type { CSSProperties, ReactNode } from 'react';

export function RevealTitle({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  return (
    <h2 className={`reveal-title${className ? ' ' + className : ''}`}>
      {lines.map((line, i) => (
        <span className="title-line" key={i} style={{ '--i': i } as CSSProperties}>
          <span>{line}</span>
        </span>
      ))}
    </h2>
  );
}
```

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 2: títulos línea por línea === */
.reveal-title .title-line {
  display: block; overflow: hidden;
  padding: 0 .12em .1em 0; margin-bottom: -.1em;
}
.reveal-title .title-line > span { display: inline-block; }
html.js .reveal-title:not(.revealed) .title-line > span { transform: translateY(110%); }
.reveal-title .title-line > span {
  transition: transform 900ms var(--ease-enter);
  transition-delay: calc(var(--i, 0) * 90ms);
}
@media (prefers-reduced-motion: reduce) {
  html.js .reveal-title:not(.revealed) .title-line > span { transform: none; }
}
```

## Paso 2.2 — Reemplazar los h2 de sección
Reemplaza CADA h2 de esta tabla por `<RevealTitle lines={[...]} />` con EXACTAMENTE estas líneas. Cada elemento del arreglo es una línea (lo que antes separaba un `<br/>`). Importa RevealTitle en cada archivo.

| Archivo | h2 actual | Reemplazo |
| --- | --- | --- |
| BrandSignature.tsx | El prestigio / no se declara. / *Se construye.* | `lines={['El prestigio', 'no se declara.', <em key="e">Se construye.</em>]}` |
| Perspective.tsx | El derecho no empieza / en el *juicio.* | `lines={['El derecho no empieza', <>en el <em>juicio.</em></>]}` |
| Method.tsx | Más criterio. / *Mejores decisiones.* | `lines={['Más criterio.', <em key="e">Mejores decisiones.</em>]}` |
| Needs.tsx | ¿Qué necesita / *proteger?* | `lines={['¿Qué necesita', <em key="e">proteger?</em>]}` |
| Experience.tsx | Cada asunto exige / su propia *ruta.* | `lines={['Cada asunto exige', <>su propia <em>ruta.</em></>]}` |
| Team.tsx | Una firma. / *Distintas miradas.* | `lines={['Una firma.', <em key="e">Distintas miradas.</em>]}` |
| Legacy.tsx | Una trayectoria que pesa. / *Un legado que responde.* | `lines={['Una trayectoria que pesa.', <em key="e">Un legado que responde.</em>]}` |
| Authority.tsx | La experiencia importa. / La preparación *también.* | `lines={['La experiencia importa.', <>La preparación <em>también.</em></>]}` |
| Follow.tsx | La claridad / necesita / *seguimiento.* | `lines={['La claridad', 'necesita', <em key="e">seguimiento.</em>]}` |
| Thinking.tsx | El criterio también / se *comparte.* | `lines={['El criterio también', <>se <em>comparte.</em></>]}` |
| FinalCta.tsx | El siguiente / movimiento *importa.* | `lines={['El siguiente', <>movimiento <em>importa.</em></>]}` |

NO toques: el h2 de Manifesto.tsx (se trabaja en la Fase 3), el h2 de ProofBand.tsx ("Millones de pesos ganados en juicios.¹"), el h2 del Dialog ni el H1 del hero.

En Thinking.tsx y FinalCta.tsx el h2 tenía la clase `reveal`: el RevealTitle la reemplaza (no la agregues).

Verifica que el texto se lea igual que antes y que la palabra en cursiva siga dorada donde lo era.

## Paso 2.3 — Escalonados
Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 2: escalonados === */
html.js [data-stagger]:not(.revealed) > * { opacity: 0; transform: translateY(18px); }
[data-stagger] > * {
  transition: opacity var(--motion-section) var(--ease-enter), transform var(--motion-section) var(--ease-enter);
  transition-delay: calc(var(--i, 0) * 90ms);
}
html.js [data-stagger]:not(.revealed) .person-image { clip-path: inset(0 0 100% 0); }
.person-image { transition: clip-path 1000ms var(--ease-enter); transition-delay: calc(var(--i, 0) * 90ms + 120ms); }
@media (prefers-reduced-motion: reduce) {
  html.js [data-stagger]:not(.revealed) > * { opacity: 1; transform: none; }
  html.js [data-stagger]:not(.revealed) .person-image { clip-path: none; }
}
```

Cambios en el JSX (SOLO estos):

| Archivo | Contenedor | Cambio |
| --- | --- | --- |
| Perspective.tsx | `<div className="risk-grid reveal">` | quitar `reveal` de la clase, agregar `data-stagger`; cada hijo `<div key={n}>` recibe `style={{ '--i': i } as CSSProperties}` (agrega el índice `i` al `.map`) |
| Experience.tsx | `<div className="case-grid">` | agregar `data-stagger`; en cada `<article className="case-card reveal">` quitar `reveal` y agregar `style={{ '--i': i } as CSSProperties}` |
| Team.tsx | `<div className="team-grid">` | agregar `data-stagger`; en cada `<article className="person reveal">` quitar `reveal` y agregar `style={{ '--i': i } as CSSProperties}`; en el `<button className="person-image">` agregar el mismo `style={{ '--i': i } as CSSProperties}` |
| Legacy.tsx | `<div className="timeline reveal">` | quitar `reveal`, agregar `data-stagger`; cada hijo `<div key={y}>` recibe `style={{ '--i': i } as CSSProperties}` (agrega `i` al `.map`) |
| Thinking.tsx | `<div className="articles">` | agregar `data-stagger`; en cada `<button className="article reveal">` quitar `reveal` y agregar `style={{ '--i': i } as CSSProperties}` |

## Paso 2.4 — Flechas en hover
1. En `src/components/ui.tsx`, cambia Arrow a: `export const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;`
2. Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 2: flechas === */
.arrow { display: inline-block; transition: transform var(--motion-fast) var(--ease-ui); }
a:hover > .arrow, button:hover > .arrow, a:focus-visible > .arrow, button:focus-visible > .arrow { transform: translate(4px, -4px); }
```

Revisa que `.button span{font-size:20px}` siga aplicando a la flecha (es un span dentro de .button; debe verse igual que antes).

## Paso 2.5 — Verificación
1. Al bajar, cada título de sección sube línea por línea desde una máscara; no se cortan las letras con descendentes (g, p, q) ni la cursiva. Si se corta algo, aumenta SOLO el `padding` de `.title-line` (máximo `0 .18em .16em 0`) y anótalo.
2. Riesgos, casos, retratos, hitos del legado y artículos aparecen uno tras otro. Los retratos se descubren de arriba hacia abajo.
3. Las flechas ↗ se mueven 4 px en diagonal al pasar el cursor. Las flechas ↓ y los demás símbolos no se mueven.
4. Con JavaScript desactivado, todo el contenido se ve. Con reducir movimiento, todo aparece sin animación.
5. `npm run build` sin errores.

## Checklist
- [ ] RevealTitle creado y aplicado a los 11 h2 de la tabla; textos idénticos.
- [ ] Manifesto, ProofBand, Dialog y H1 sin tocar.
- [ ] Escalonados en los 5 contenedores.
- [ ] Flechas animadas solo en `.arrow`.
- [ ] `styles.css` intacto.
- [ ] Build OK, capturas, bitácora, commit "Fase 2: títulos y escalonados", DETENTE.
