# FASE 3 — Escenas guiadas por el scroll

Requisito: Fase 2 aprobada. Rama `mejoras-vector`.
Regla de esta fase: NUNCA se bloquea ni se secuestra el scroll. La rueda y el touch funcionan normal; solo se lee la posición.

## Paso 3.1 — Método BJG fijo con línea de progreso (solo escritorio)
En `src/components/Method.tsx`:

1. Envuelve SOLO estos tres bloques — `<div className="method-nav" …>`, `<div className="method-progress" …>` y `<div id="method-content" …>` — dentro de:
   ```tsx
   <div ref={pinRef} className={`method-pin${pinned ? ' is-pinned' : ''}`}>
     <div ref={stickyRef} className="method-sticky">
       {/* method-nav, method-progress y method-content aquí, sin cambios salvo los indicados abajo */}
     </div>
   </div>
   ```
   `section-top` y `split` quedan FUERA, arriba, como hoy.

2. Agrega esta lógica dentro del componente (el estado `step` ya vive aquí desde la Fase 0):
   ```tsx
   const pinRef = useRef<HTMLDivElement>(null);
   const stickyRef = useRef<HTMLDivElement>(null);
   const barRef = useRef<HTMLSpanElement>(null);
   const [pinned, setPinned] = useState(false);
   const STICKY_TOP = 110;

   useEffect(() => {
     const mq = window.matchMedia('(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)');
     const update = () => setPinned(mq.matches);
     update();
     mq.addEventListener('change', update);
     return () => mq.removeEventListener('change', update);
   }, []);

   useEffect(() => {
     if (!pinned) return;
     let raf = 0;
     const measure = () => {
       const pin = pinRef.current, sticky = stickyRef.current;
       if (!pin || !sticky) return;
       const r = pin.getBoundingClientRect();
       const scrollable = Math.max(1, pin.offsetHeight - sticky.offsetHeight);
       const p = Math.min(1, Math.max(0, (STICKY_TOP - r.top) / scrollable));
       const next = Math.min(5, Math.floor(p * 6));
       setStep(s => (s === next ? s : next));
       if (barRef.current) barRef.current.style.width = `${Math.max(p * 100, 100 / 6)}%`;
     };
     const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
     measure();
     window.addEventListener('scroll', onScroll, { passive: true });
     window.addEventListener('resize', onScroll);
     return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
   }, [pinned]);

   const goTo = (i: number) => {
     if (!pinned) { setStep(i); return; }
     const pin = pinRef.current, sticky = stickyRef.current;
     if (!pin || !sticky) { setStep(i); return; }
     const r = pin.getBoundingClientRect();
     const scrollable = Math.max(1, pin.offsetHeight - sticky.offsetHeight);
     const target = window.scrollY + r.top - STICKY_TOP + ((i + 0.5) / 6) * scrollable;
     window.scrollTo({ top: target, behavior: 'smooth' });
   };
   ```
3. En los botones de `method-nav` cambia `onClick={()=>setStep(i)}` por `onClick={()=>goTo(i)}`. En el `circle-button` cambia `onClick={()=>setStep((step+1)%6)}` por `onClick={()=>goTo((step+1)%6)}`.
4. En `method-progress`, el `<span>` queda así: `<span ref={barRef} style={{width:`${(step+1)/6*100}%`}}/>` (cuando está fijo, el efecto reescribe el ancho de forma continua).
5. Agrega `key={step}` y la clase `method-swap` al `<div>` que contiene el Eyebrow, h3, p y method-output dentro de `method-content` (el div sin clase que hoy está entre `method-number` y `circle-button`), y `key={step}` también al `<span className="method-number">`.

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 3: método fijo === */
.method-pin.is-pinned { height: 330vh; }
.method-pin.is-pinned .method-sticky { position: sticky; top: 110px; }
.method-pin.is-pinned .method-progress span { transition: none; }
@media (prefers-reduced-motion: no-preference) {
  .method-swap { animation: method-swap 420ms var(--ease-enter) both; }
  .method-content .method-number { animation: method-swap 420ms var(--ease-enter) both; }
}
@keyframes method-swap {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: none; }
}
```

Verifica: en 1440×900, al llegar al Método la barra de pasos se queda fija y, al seguir bajando, avanza sola de 01 a 06; la línea dorada crece de forma continua; al terminar el paso 06 la página sigue normal. Clic en un paso lleva el scroll a ese paso. En móvil o con reducir movimiento funciona exactamente como antes (botones, sin fijar).

## Paso 3.2 — Manifiesto palabra por palabra
En `src/components/Manifesto.tsx`, reemplaza el `<h2 className="reveal">…</h2>` por:

```tsx
<h2 ref={titleRef} className="manifesto-words" aria-label="No todo caso debe litigarse.">
  {MANIFESTO.map((line, li) => (
    <span className="manifesto-line" key={li} aria-hidden="true">
      {line.map(w => (
        <span className="word" key={w.n} style={{ '--w': w.n } as CSSProperties}>
          {w.em ? <em>{w.t}</em> : w.t}{' '}
        </span>
      ))}
    </span>
  ))}
</h2>
```

Con, ARRIBA del componente (fuera de la función):

```tsx
const MANIFESTO = [
  [{ t: 'No', n: 0 }, { t: 'todo', n: 1 }, { t: 'caso', n: 2 }],
  [{ t: 'debe', n: 3 }, { t: 'litigarse.', n: 4, em: true }],
];
```

Y dentro del componente:

```tsx
const titleRef = useRef<HTMLHeadingElement>(null);
useEffect(() => {
  const el = titleRef.current;
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf = 0;
  const measure = () => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5)));
    el.style.setProperty('--p', p.toFixed(3));
  };
  const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
  measure();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
}, []);
```

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 3: manifiesto === */
.manifesto-words { --p: 1; --n: 5; }
.manifesto-words .manifesto-line { display: block; }
.manifesto-words .word {
  opacity: clamp(.18, calc(var(--p) * (var(--n) + 1) - var(--w)), 1);
  transition: opacity 120ms linear;
}
```

Verifica: al bajar, las 5 palabras se iluminan una por una; "litigarse." sigue en dorado y cursiva; el lector de pantalla lee "No todo caso debe litigarse." una sola vez.

## Paso 3.3 — Cifras sobre placa de latón
1. Convierte la textura (herramienta temporal, NO se agrega a package.json):
   ```bash
   npx --yes sharp-cli -i "../JGuadarramaMex/assets/referencias/placa-dorada.png" -o public/images/placa-laton.webp -f webp -q 80 resize 1200
   ls -lh public/images/placa-laton.webp
   ```
   Debe pesar menos de 200 KB. Si `sharp-cli` falla, usa `cwebp -q 80 -resize 1200 0 entrada salida` si existe; si no, DETENTE y anótalo.
2. En `src/components/ProofBand.tsx`:
   - Agrega `data-reveal` y la clase `plate` al `<strong>1979</strong>` → `<strong className="plate" data-reveal>1979</strong>`.
   - En el `<strong>` del monto, agrega `className="plate" data-reveal` y `aria-label="Más de 1,800 millones de pesos"`, y reemplaza el texto `$1,800` por `${count}` dentro de un `<span aria-hidden="true">`. El `<span>+</span>` y el `<span className="proof-unit">M</span>` quedan igual, ambos con `aria-hidden="true"`.
   - Lógica del conteo:
     ```tsx
     const amountRef = useRef<HTMLElement>(null);
     const [count, setCount] = useState('1,800');
     useEffect(() => {
       const el = amountRef.current;
       if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
       let raf = 0; let started = false;
       setCount('0');
       const io = new IntersectionObserver(([entry]) => {
         if (!entry.isIntersecting || started) return;
         started = true; io.disconnect();
         const t0 = performance.now(), D = 1600, TARGET = 1800;
         const tick = (t: number) => {
           const k = Math.min(1, (t - t0) / D);
           const eased = 1 - Math.pow(1 - k, 3);
           setCount(Math.round(TARGET * eased).toLocaleString('en-US'));
           if (k < 1) raf = requestAnimationFrame(tick);
         };
         raf = requestAnimationFrame(tick);
       }, { threshold: 0.4 });
       io.observe(el);
       return () => { io.disconnect(); cancelAnimationFrame(raf); };
     }, []);
     ```
     y `ref={amountRef}` en el `<strong>` del monto.

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 3: placa de latón === */
.proof-band .plate {
  background-image:
    linear-gradient(100deg, transparent 40%, rgba(255, 250, 235, .6) 50%, transparent 60%),
    url('/images/placa-laton.webp');
  background-size: 250% 100%, cover;
  background-position: 150% 0, center;
  background-repeat: no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: brightness(.8) contrast(1.15);
}
.proof-band .plate.revealed { animation: plate-shine 1600ms var(--ease-enter) 200ms both; }
@keyframes plate-shine {
  from { background-position: 150% 0, center; }
  to   { background-position: -50% 0, center; }
}
@supports not ((-webkit-background-clip: text) or (background-clip: text)) {
  .proof-band .plate { color: #8a6737; background: none; filter: none; }
}
```

Verifica el contraste: las cifras deben leerse con claridad sobre el fondo claro. Si se ven pálidas, cambia SOLO el filtro a `brightness(.65) contrast(1.25)` y anótalo.

## Paso 3.4 — Legado: la línea se dibuja
Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 3: legado === */
.timeline > div { border-top-color: transparent; }
.timeline > div::after {
  content: ''; position: absolute; top: -1px; left: 0; right: 0; height: 1px;
  background: rgba(255, 255, 255, .15);
  transform: scaleX(0); transform-origin: left;
  transition: transform var(--motion-cinematic) var(--ease-enter);
  transition-delay: calc(var(--i, 0) * 250ms);
}
.timeline.revealed > div::after { transform: scaleX(1); }
html:not(.js) .timeline > div::after { transform: scaleX(1); }
```

## Paso 3.5 — Seguimiento: la barra se llena
Agrega `data-reveal` al `<div className="dashboard reveal">` de Follow.tsx (deja la clase `reveal`). Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 3: seguimiento === */
.dashboard-line span { transition: width 1400ms var(--ease-enter) 300ms; }
html.js .dashboard:not(.revealed) .dashboard-line span { width: 0; }
```

## Paso 3.6 — ¿Qué necesita proteger?: cambio suave
En `src/components/Needs.tsx`, agrega `key={need}` y la clase `needs-swap` a un `<div>` NUEVO que envuelva TODO el contenido interior de `needs-detail` (deja `needs-detail` como contenedor con su id y aria-live). En el `.map` de `topics`, agrega `style={{ '--i': i } as CSSProperties}` a cada `<li>` (agrega el índice `i`).

```css
/* === Fase 3: necesidades === */
@media (prefers-reduced-motion: no-preference) {
  .needs-swap { animation: method-swap 380ms var(--ease-enter) both; }
  .needs-swap li { animation: method-swap 420ms var(--ease-enter) both; animation-delay: calc(80ms + var(--i, 0) * 70ms); }
}
```

## Paso 3.7 — Halo dorado (solo escritorio con mouse)
Agrega el atributo `data-spotlight` a: cada `article.case-card` (Experience.tsx), el `div.needs-detail` (Needs.tsx) y cada `button.article` (Thinking.tsx).

Crea `src/motion/useSpotlight.ts`:

```ts
import { useEffect } from 'react';

export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-spotlight]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}
```

Llama `useSpotlight();` en `App()` justo después de `useReveal();`.

```css
/* === Fase 3: halo === */
[data-spotlight] { position: relative; isolation: isolate; }
[data-spotlight]::before {
  content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(200, 161, 101, .12), transparent 60%);
  opacity: 0; transition: opacity var(--motion-ui) var(--ease-ui);
}
@media (hover: hover) and (pointer: fine) {
  [data-spotlight]:hover::before { opacity: 1; }
}
```

## Paso 3.8 — Verificación
1. Método: fijo y con progreso en 1440×900; normal en 375×812 y con reducir movimiento.
2. Manifiesto: palabra por palabra al bajar; completo con reducir movimiento.
3. 1979 y $1,800 con textura de latón legible; el monto cuenta de 0 a 1,800 una sola vez; el brillo barre una vez.
4. Legado: la línea de cada hito se dibuja de izquierda a derecha.
5. Seguimiento: la barra del panel se llena al entrar.
6. Necesidades: al cambiar de ruta, el detalle aparece suave y la lista escalonada.
7. Halo dorado al mover el mouse sobre casos, detalle de necesidades y artículos; nada en móvil.
8. Scroll fluido, sin saltos ni bloqueos. `npm run build` sin errores.

## Checklist
- [ ] Método fijo con progreso (solo escritorio), clic lleva al paso.
- [ ] Manifiesto palabra por palabra, accesible.
- [ ] Placa de latón + conteo + brillo; textura < 200 KB; sharp no está en package.json.
- [ ] Legado, seguimiento, necesidades y halo.
- [ ] `styles.css` intacto; sin dependencias nuevas.
- [ ] Build OK, capturas, bitácora, commit "Fase 3: escenas con scroll", DETENTE.
