# FASE 4 — Ocultar marcadores, valores y "La oficina"

Requisito: Fase 3 aprobada. Rama `mejoras-vector`.
Regla: en el sitio publicado no debe verse ningún texto entre corchetes `[ … ]`. NO inventes contenido para reemplazarlos: se ocultan.

## Paso 4.1 — Interruptores de contenido
Agrega al FINAL de `src/content.ts`:

```ts
// Interruptores: cambiar a true solo cuando el cliente entregue y apruebe el contenido.
export const SHOW_CASES = false;      // casos reales autorizados
export const SHOW_TEAM_NAMES = false; // nombres y cargos confirmados
```

## Paso 4.2 — Experiencia (casos)
- En `App.tsx`, renderiza `<Experience />` SOLO si `SHOW_CASES` es true: `{SHOW_CASES && <Experience />}`.
- En `ProofBand.tsx`, el enlace `CONOZCA NUESTRA EXPERIENCIA` cambia su `href` de `#experiencia` a `#firma`. El texto NO cambia.

## Paso 4.3 — Equipo sin marcadores
En `src/components/Team.tsx`:
- El `<h3>[Nombre del especialista]</h3>` y el `<p>[Cargo y área por confirmar]</p>` se renderizan SOLO si `SHOW_TEAM_NAMES` es true.
- El `aria-label` del botón `Ver perfil pendiente ${i+1}` cambia a `Ver retrato ${i+1} del equipo`.
- Borra del JSX el párrafo `<p className="small">Fotografías del levantamiento de BJG. …</p>` (es una nota interna).

En el bloque del modal `profile` dentro de `App.tsx`:
- `<h3>[Nombre por confirmar]</h3>` y `<p>[Especialidad, cargo y semblanza aprobada]</p>` se renderizan SOLO si `SHOW_TEAM_NAMES` es true.
- El `<p className="notice">…</p>` se elimina.

## Paso 4.4 — Valores en el Legado
En `src/components/Legacy.tsx`, DESPUÉS del `<div className="timeline" …>…</div>` y antes de `</section>`, agrega:

```tsx
<div className="values reveal" aria-label="Valores de la firma">
  <span className="values-label">NUESTRA BRÚJULA</span>
  <ul>
    <li>Lealtad</li>
    <li>Confianza</li>
    <li>Honestidad</li>
  </ul>
</div>
```

```css
/* === Fase 4: valores === */
.values { margin-top: 72px; padding-top: 32px; border-top: 1px solid rgba(255, 255, 255, .15); display: flex; align-items: baseline; gap: 48px; flex-wrap: wrap; }
.values-label { font-size: 9px; letter-spacing: .18em; font-weight: 600; color: var(--gold); }
.values ul { list-style: none; margin: 0; padding: 0; display: flex; gap: 48px; flex-wrap: wrap; }
.values li { font-family: 'Playfair Display Variable', Georgia, serif; font-size: clamp(28px, 3vw, 44px); line-height: 1.1; color: var(--ivory); }
.values li + li::before { content: '·'; color: var(--gold); margin-right: 48px; }
@media (max-width: 640px) {
  .values { gap: 20px; margin-top: 45px; }
  .values ul { flex-direction: column; gap: 10px; }
  .values li + li::before { content: none; }
}
```

## Paso 4.5 — Sección "La oficina"
1. Convierte 3 fotos (herramienta temporal; NO va a package.json):
   ```bash
   npx --yes sharp-cli -i "../JGuadarramaMex/assets/fotos/IMG_1206.JPG" -o public/images/oficina-1.webp -f webp -q 78 resize 1400
   npx --yes sharp-cli -i "../JGuadarramaMex/assets/fotos/IMG_1231.JPG" -o public/images/oficina-2.webp -f webp -q 78 resize 1400
   npx --yes sharp-cli -i "../JGuadarramaMex/assets/fotos/IMG_1263.JPG" -o public/images/oficina-3.webp -f webp -q 78 resize 1400
   ls -lh public/images/oficina-*.webp
   ```
   Cada una debe pesar ≤ 300 KB (si no, repite con `-q 70`). Respeta la orientación EXIF (si sale girada, agrega `rotate` antes de `resize`). Mira las 3 imágenes: IMG_1206 es el librero en forma de árbol; IMG_1231 y IMG_1263 son despachos con un abogado al fondo (está bien que aparezcan). Si alguna muestra un documento con datos legibles, DETENTE y anótalo en la bitácora.
2. Crea `src/components/Office.tsx`:

```tsx
import { Eyebrow } from './ui';
import { RevealTitle } from './RevealTitle';

const PHOTOS = [
  { src: '/images/oficina-1.webp', alt: 'Librero en la oficina de Bufete Jurídico Guadarrama en Toluca' },
  { src: '/images/oficina-2.webp', alt: 'Despacho de Bufete Jurídico Guadarrama en Toluca' },
  { src: '/images/oficina-3.webp', alt: 'Despacho con vista exterior en Bufete Jurídico Guadarrama' },
];

export function Office() {
  return (
    <section id="oficina" className="section office">
      <div className="section-top"><Eyebrow>TOLUCA, ESTADO DE MÉXICO</Eyebrow></div>
      <div className="split reveal">
        <RevealTitle lines={['Lo recibimos', <em key="e">en persona.</em>]} />
        <p className="lead">Jesús González Ortega #213, Col. Ferrocarriles Nacionales, Toluca, Edo. Méx., C.P. 50070.</p>
      </div>
      <div className="office-gallery" data-stagger>
        {PHOTOS.map((p, i) => (
          <figure key={p.src} style={{ ['--i' as string]: i }}>
            <img src={p.src} alt={p.alt} loading="lazy" width="1400" height="933" />
          </figure>
        ))}
      </div>
    </section>
  );
}
```
Ajusta `width`/`height` a las dimensiones reales que dé `sips -g pixelWidth -g pixelHeight`.

3. En `App.tsx`, renderiza `<Office />` justo DESPUÉS de `<Team … />` y ANTES de `<Legacy />`.

```css
/* === Fase 4: la oficina === */
.office { background: var(--nogal); color: var(--ivory); }
.office .eyebrow { color: var(--gold); }
.office .split p { color: #e2d6c6; }
.office-gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 64px; }
.office-gallery figure { margin: 0; aspect-ratio: 4 / 5; overflow: hidden; background: #4a3324; }
.office-gallery img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.85); transition: transform 600ms var(--ease-enter), filter 400ms; }
.office-gallery figure:hover img { transform: scale(1.035); filter: saturate(1); }
@media (max-width: 640px) {
  .office-gallery { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 82%; overflow-x: auto; scroll-snap-type: x mandatory; gap: 14px; margin: 35px -6% 0; padding: 0 6%; }
  .office-gallery figure { scroll-snap-align: start; }
}
```

4. En `Header.tsx`, NO agregues enlace nuevo. En `Footer.tsx`, en la columna LA FIRMA, agrega después de "Nuestro equipo": `<a href="#oficina">La oficina</a>`.

## Paso 4.6 — Verificación
1. `grep -rn "\[" src/components src/App.tsx | grep -v "\[\]" ` → no debe quedar ningún texto visible entre corchetes, salvo los de los avisos legales (modal `legal`), que se atienden en la Fase 5.
2. La sección Experiencia no aparece; el enlace "CONOZCA NUESTRA EXPERIENCIA" lleva al equipo.
3. Equipo: 3 retratos sin nombres; los perfiles abren solo con la foto.
4. Valores bajo el legado; La oficina con fondo nogal, 3 fotos, carrusel deslizable en móvil.
5. Build OK.

## Checklist
- [ ] Interruptores en content.ts; Experience oculta.
- [ ] Sin marcadores visibles en equipo y perfiles.
- [ ] Valores agregados (solo las 3 palabras).
- [ ] La oficina con 3 fotos ≤ 300 KB y la dirección real.
- [ ] Enlace "La oficina" en el footer.
- [ ] Build OK, capturas, bitácora, commit "Fase 4: contenido y oficina", DETENTE.
