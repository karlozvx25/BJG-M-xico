# FASE 1 — Entrada con el búho, hero con el equipo y header que se encoge

Requisito: Fase 0 terminada y aprobada. Trabaja en la rama `mejoras-vector`.

## Paso 1.1 — Copiar imágenes (solo copiar, no editar)
Desde la carpeta del proyecto ejecuta EXACTAMENTE:

```bash
cp "../JGuadarramaMex/web/public/img/hero-equipo.webp" public/images/hero-equipo.webp
cp "../JGuadarramaMex/web/public/img/hero-equipo-mobile.webp" public/images/hero-equipo-mobile.webp
cp "../JGuadarramaMex/web/public/buho-dorado.png" public/images/buho-dorado.png
sips -g pixelWidth -g pixelHeight public/images/hero-equipo.webp public/images/hero-equipo-mobile.webp
```

Anota los anchos y altos que imprime `sips`; los usarás en los atributos `width` y `height`. Si `sips` no lee WebP, abre la imagen en el navegador y lee sus dimensiones con `naturalWidth`/`naturalHeight`.

## Paso 1.2 — CSS de la "luz de muro"
Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 1: luz de muro === */
@property --p {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 100%;
}
.lightwall {
  -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 var(--p), transparent calc(var(--p) + 15%));
  mask-image: linear-gradient(90deg, #000 0%, #000 var(--p), transparent calc(var(--p) + 15%));
}
html.js .lightwall:not(.is-on) { --p: -15%; }
.lightwall.is-on {
  animation: lightwall var(--motion-cinematic) var(--ease-enter) both;
  animation-delay: calc(var(--i, 0) * 150ms);
}
@keyframes lightwall {
  from { --p: -15%; text-shadow: 0 0 24px rgba(200, 161, 101, .35); }
  to   { --p: 100%; text-shadow: 0 0 0 rgba(200, 161, 101, 0); }
}
@supports not (mask-image: linear-gradient(#000, #000)) {
  html.js .lightwall:not(.is-on) { opacity: 0; }
  .lightwall.is-on { opacity: 1; transition: opacity var(--motion-section) var(--ease-enter); }
}
@media (prefers-reduced-motion: reduce) {
  html.js .lightwall:not(.is-on), .lightwall, .lightwall.is-on { --p: 100%; animation: none; opacity: 1; }
}
```

## Paso 1.3 — Pantalla de entrada (Intro)
Crea `src/components/Intro.tsx` con EXACTAMENTE este contenido:

```tsx
import { useEffect, useState } from 'react';

export function shouldShowIntro(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem('bjg-intro') !== '1';
  } catch {
    return false;
  }
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    try { sessionStorage.setItem('bjg-intro', '1'); } catch { /* sin almacenamiento */ }
    const t1 = window.setTimeout(() => setLeaving(true), 1300);
    const t2 = window.setTimeout(onDone, 1700);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [onDone]);
  return (
    <div className={`intro${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="intro-medal lightwall is-on">
        <img src="/images/buho-dorado.png" alt="" width="96" height="96" />
      </div>
      <div className="intro-bar"><span /></div>
      <p className="intro-label">BUFETE JURÍDICO GUADARRAMA · DESDE 1979</p>
    </div>
  );
}
```

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 1: entrada === */
.intro {
  position: fixed; inset: 0; z-index: 200;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px;
  background: var(--navy); pointer-events: none;
  transition: opacity 400ms var(--ease-ui);
}
.intro.is-leaving { opacity: 0; }
.intro-medal {
  width: 96px; height: 96px; border-radius: 50%; overflow: hidden;
  border: 1px solid var(--gold); box-shadow: 0 0 32px rgba(200, 161, 101, .3);
}
.intro-medal img { width: 100%; height: 100%; object-fit: cover; }
.intro-bar { width: 160px; height: 1px; background: rgba(255, 255, 255, .15); overflow: hidden; }
.intro-bar span {
  display: block; height: 100%; background: var(--gold);
  transform-origin: left; animation: intro-bar 1200ms var(--ease-enter) both;
}
@keyframes intro-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.intro .intro-label {
  font-family: 'Inter Variable', Arial, Helvetica, sans-serif;
  font-size: 9px; line-height: 1.6; letter-spacing: .22em; color: #c9b89b; margin: 0;
}
```

En `App.tsx`:
1. Importa: `import { useCallback, useState } from 'react';` (fusiona con los imports que ya existan) e `import { Intro, shouldShowIntro } from './components/Intro';`.
2. Dentro de `App()`, al inicio:
   ```tsx
   const [introInitial] = useState(shouldShowIntro);
   const [introOn, setIntroOn] = useState(introInitial);
   const endIntro = useCallback(() => setIntroOn(false), []);
   ```
3. Justo después del `<a className="skip" …>`, agrega: `{introOn && <Intro onDone={endIntro} />}`.
4. Pasa al Hero la prop `introDelay={introInitial ? 1300 : 150}`.

## Paso 1.4 — Hero
En `src/components/Hero.tsx`:

1. Agrega la prop `introDelay: number` y este estado/efecto:
   ```tsx
   const [on, setOn] = useState(false);
   useEffect(() => {
     const t = window.setTimeout(() => setOn(true), introDelay);
     return () => window.clearTimeout(t);
   }, [introDelay]);
   ```
2. Reemplaza el `<div className="hero-photo">…</div>` completo por (pon los width/height reales del Paso 1.1):
   ```tsx
   <div className="hero-photo">
     <picture>
       <source media="(max-width: 640px)" srcSet="/images/hero-equipo-mobile.webp" />
       <img src="/images/hero-equipo.webp" alt="Equipo de Bufete Jurídico Guadarrama en su oficina de Toluca" fetchPriority="high" width="ANCHO_REAL" height="ALTO_REAL" />
     </picture>
   </div>
   ```
3. Cambia SOLO el texto del Eyebrow del hero de `BUFETE JURÍDICO GUADARRAMA · MÉXICO` a `BUFETE JURÍDICO GUADARRAMA · TOLUCA, ESTADO DE MÉXICO`.
4. Reemplaza el `<h1>…</h1>` por (este cambio de mayúsculas a tipo oración SÍ está autorizado):
   ```tsx
   <h1 className="hero-title">
     <span className={`hero-line lightwall${on ? ' is-on' : ''}`} style={{ '--i': 0 } as CSSProperties}>Un caso complejo</span>
     <span className={`hero-line lightwall${on ? ' is-on' : ''}`} style={{ '--i': 1 } as CSSProperties}>necesita más que</span>
     <span className={`hero-line lightwall${on ? ' is-on' : ''}`} style={{ '--i': 2 } as CSSProperties}><em>una opinión.</em></span>
   </h1>
   ```
   Agrega al inicio del archivo: `import type { CSSProperties } from 'react';` (y `useEffect`, `useState` en el import de 'react').
5. Nada más cambia en el hero: botones, `hero-copy`, `hero-proof`, `photo-caption`, `hero-bottom` y textos quedan igual.

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 1: hero === */
.hero-title .hero-line { display: block; }
.hero-content { width: min(58%, 760px); }
.hero-photo { left: 0; right: 0; width: 100%; }
.hero-photo picture { display: block; width: 100%; height: 100%; }
.hero-photo img { object-position: 70% 30%; filter: saturate(.8) brightness(.8); }
.hero-photo::after {
  background:
    linear-gradient(90deg, rgba(11, 23, 32, .94) 0%, rgba(11, 23, 32, .72) 38%, rgba(11, 23, 32, .22) 72%, rgba(11, 23, 32, .12) 100%),
    linear-gradient(0deg, var(--navy) 0%, transparent 35%);
}
@media (prefers-reduced-motion: no-preference) {
  .hero-photo img { animation: hero-photo-in 1200ms var(--ease-enter) both; }
}
@keyframes hero-photo-in {
  from { opacity: 0; transform: scale(1.06); }
  to   { opacity: 1; transform: scale(1); }
}
@media (max-width: 900px) {
  .hero-content { width: 95%; }
  .hero-photo { width: 100%; }
}
@media (max-width: 640px) {
  .hero-content { width: 100%; }
  .hero-photo { top: auto; bottom: 0; width: 100%; height: 52%; opacity: 1; }
  .hero-photo img { object-position: 50% 20%; }
  .hero-photo::after {
    background:
      linear-gradient(180deg, var(--navy) 0%, rgba(11, 23, 32, .35) 30%, rgba(11, 23, 32, .25) 70%, var(--navy) 100%);
  }
}
```

## Paso 1.5 — Header que se encoge al hacer scroll
En `src/components/Header.tsx`:

```tsx
const [scrolled, setScrolled] = useState(false);
useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);
```

Y cambia `className="header"` por `className={`header${scrolled ? ' is-scrolled' : ''}`}`.

Agrega al FINAL de `src/styles/vector.css`:

```css
/* === Fase 1: header === */
.header { transition: height var(--motion-ui) var(--ease-ui), background-color var(--motion-ui) var(--ease-ui); }
.header.is-scrolled {
  height: 72px;
  background: rgba(244, 241, 233, .88);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
@media (max-width: 900px) {
  .header.is-scrolled { height: 64px; }
  .header.is-scrolled .navigation { top: 63px; }
}
@media (max-width: 640px) {
  .header.is-scrolled { height: 60px; }
  .header.is-scrolled .navigation { top: 59px; }
}
```

## Paso 1.6 — Verificación
1. Abre el sitio en una ventana privada: aparece la entrada (fondo navy, búho en medallón circular con borde dorado, barra dorada que se llena, texto "BUFETE JURÍDICO GUADARRAMA · DESDE 1979"), dura ~1.7 s y se desvanece. Recarga la página: NO vuelve a aparecer (misma sesión).
2. Después de la entrada, las 3 líneas del H1 aparecen con un barrido de luz de izquierda a derecha, una tras otra.
3. Escritorio 1440×900: la foto del equipo ocupa todo el hero; las caras se ven a la derecha y NO quedan tapadas por el texto. Si el texto tapa alguna cara, ajusta SOLO `object-position` de `.hero-photo img` (prueba 75% 30%, luego 80% 30%) y anótalo en la bitácora.
4. Móvil 375×812: el texto queda arriba y la foto abajo, con las caras visibles y sin texto encima.
5. Al bajar más de 40 px, el header pasa de 92 a 72 px con fondo translúcido. El menú móvil sigue abriendo justo debajo del header.
6. Con "reducir movimiento" activo en el sistema: no hay entrada, el H1 se ve completo de inmediato y la foto no se anima.
7. `npm run build` sin errores.

## Checklist (márcalo en tu respuesta)
- [ ] 3 imágenes copiadas a `public/images/`; width/height reales en el `<img>`.
- [ ] Intro: una vez por sesión, sin bloquear el scroll, desactivada con reducir movimiento.
- [ ] H1 en tipo oración con luz de muro por línea.
- [ ] Eyebrow del hero con "TOLUCA, ESTADO DE MÉXICO"; ningún otro texto cambió.
- [ ] Caras visibles en escritorio y móvil.
- [ ] Header que se encoge, menú móvil bien posicionado.
- [ ] `styles.css` intacto; todo el CSS nuevo en `vector.css`.
- [ ] Build OK, capturas, bitácora, commit "Fase 1: entrada y hero", DETENTE.
