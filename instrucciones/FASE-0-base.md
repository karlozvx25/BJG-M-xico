# FASE 0 — Base técnica (SIN cambios visuales)

Objetivo: preparar el código para las siguientes fases. Al terminar, el sitio debe verse y comportarse EXACTAMENTE igual que antes, en escritorio y en móvil.

## Paso 0.1 — Git
En la terminal, dentro de la carpeta del proyecto (`~/Antigravity/Guadarrama Mexico`), ejecuta EXACTAMENTE:

```bash
git init -b main
git remote add origin https://github.com/karlozvx25/BJG-M-xico.git
git fetch origin
git reset origin/main
git status
```

`git status` debe mostrar como "untracked" SOLO: `AGENTS.md`, `BITACORA.md`, `BRIEF-MAESTRO.md`, `GEMINI.md`, `PENDIENTES.md`, `PROMPT-MAESTRO.md` e `instrucciones/`. Si aparece cualquier archivo del código como modificado, DETENTE y anótalo en BITACORA.md.

Después:

```bash
git checkout -b mejoras-vector
git add AGENTS.md BITACORA.md BRIEF-MAESTRO.md GEMINI.md PENDIENTES.md PROMPT-MAESTRO.md instrucciones
git commit -m "Fase 0: instrucciones de Vector Inside"
```

Nunca hagas `git push`.

## Paso 0.2 — Instalar y comprobar
```bash
npm ci
npm run build
```
Debe terminar sin errores. Abre `npm run dev` y toma capturas "ANTES" del sitio completo a 1440×900 y 375×812 (guárdalas en `docs/capturas/fase-0/antes/` si puedes). Las usarás para comparar al final.

## Paso 0.3 — Clase `js` en <html>
En `src/main.tsx`, agrega esta línea ANTES de `ReactDOM.createRoot(...)`:

```ts
document.documentElement.classList.add('js');
```

Y agrega, después de `import './styles.css';`, estas dos líneas (en este orden):

```ts
import './styles/motion.css';
import './styles/vector.css';
```

## Paso 0.4 — Archivos de estilo nuevos
Crea `src/styles/motion.css` con EXACTAMENTE este contenido:

```css
/* Tokens de movimiento — Vector Inside. No editar sin instrucción. */
:root {
  --motion-fast: 180ms;
  --motion-ui: 240ms;
  --motion-section: 700ms;
  --motion-cinematic: 1100ms;
  --ease-enter: cubic-bezier(.16, 1, .3, 1);
  --ease-ui: cubic-bezier(.2, .8, .2, 1);
  --nogal: #5A3E2B;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Crea `src/styles/vector.css` con EXACTAMENTE este contenido:

```css
/* Estilos agregados por Vector Inside. Cada fase agrega su bloque al final, con su encabezado. */
```

## Paso 0.5 — Separar App.tsx en componentes
Crea la carpeta `src/components/` y separa el código de `src/App.tsx` en estos archivos. El JSX de cada sección se copia TAL CUAL desde App.tsx (mismos textos, clases, atributos, orden). Solo cambia de dónde vienen las funciones (props).

| Archivo | Contenido | Props |
| --- | --- | --- |
| `src/components/ui.tsx` | `Arrow` y `Eyebrow` (exportados) | — |
| `src/components/BrandLogo.tsx` | función `BrandLogo` | igual que hoy |
| `src/components/BrandSignature.tsx` | función `BrandSignature` | — |
| `src/components/Dialog.tsx` | función `Dialog` | igual que hoy |
| `src/components/Contact.tsx` | función `Contact` | `initial: string` |
| `src/components/Portal.tsx` | función `Portal` | — |
| `src/components/Header.tsx` | el `<header className="header">…</header>` completo | `onContact: () => void`, `onPortal: () => void` |
| `src/components/Hero.tsx` | `<section className="hero" id="inicio">…</section>` | `onContact: () => void` |
| `src/components/ProofBand.tsx` | `<section className="proof-band" …>…</section>` | — |
| `src/components/Perspective.tsx` | `<section id="perspectiva" …>…</section>` | — |
| `src/components/Method.tsx` | `<section id="metodo" …>…</section>` | — (el estado `step` se MUEVE aquí) |
| `src/components/Needs.tsx` | `<section id="proteger" …>…</section>` | `onContact: (need: string) => void` (el estado `need` se MUEVE aquí) |
| `src/components/Manifesto.tsx` | `<section className="manifesto charcoal">…</section>` | — |
| `src/components/Experience.tsx` | `<section id="experiencia" …>…</section>` | — |
| `src/components/Team.tsx` | `<section id="firma" …>…</section>` | `onProfile: (index: number) => void` |
| `src/components/Legacy.tsx` | `<section className="section navy legacy">…</section>` | — |
| `src/components/Authority.tsx` | `<section className="section light authority">…</section>` | — |
| `src/components/Follow.tsx` | `<section id="seguimiento" …>…</section>` | `onPortal: () => void` |
| `src/components/Thinking.tsx` | `<section id="pensamiento" …>…</section>` | `onArticle: (index: number) => void` |
| `src/components/FinalCta.tsx` | `<section id="contacto" …>…</section>` | `onContact: () => void` |
| `src/components/Footer.tsx` | `<footer className="footer charcoal">…</footer>` | `onContact: () => void`, `onPortal: () => void`, `onLegal: (title: string) => void` |

Reglas de la separación:
1. El estado `menu` se mueve dentro de `Header.tsx` (incluye `setMenu(false)` en los enlaces, como hoy). En el botón "Analicemos su caso" del header, llama `setMenu(false)` y luego `onContact()`.
2. `App.tsx` conserva: `modal`, `contactNeed`, la función `contact`, la función `close`, el `<a className="skip">`, el botón `mobile-contact`, y el bloque `{modal && <Dialog …>}` COMPLETO (cópialo tal cual).
3. Reemplazos de llamadas:
   - `contact()` dentro de las secciones → `onContact()`.
   - `contact(needs[need].title)` en Needs → `onContact(needs[need].title)`.
   - `setModal({kind:'portal'})` → `onPortal()`.
   - `setModal({kind:'profile',index:i})` → `onProfile(i)`.
   - `setModal({kind:'article',index:i})` → `onArticle(i)`.
   - `setModal({kind:'legal',title})` → `onLegal(title)`.
4. En App.tsx, conecta así: `onContact={contact}` (Header, Hero, FinalCta, Footer), `onContact={(v)=>contact(v)}` (Needs), `onPortal={()=>setModal({kind:'portal'})}`, `onProfile={(i)=>setModal({kind:'profile',index:i})}`, `onArticle={(i)=>setModal({kind:'article',index:i})}`, `onLegal={(title)=>setModal({kind:'legal',title})}`.
5. El orden en el `<main id="contenido">` es exactamente el actual: Hero, ProofBand, BrandSignature, Perspective, Method, Needs, Manifesto, Experience, Team, Legacy, Authority, Follow, Thinking, FinalCta. Footer va después de `</main>`.
6. Importa `method`, `needs`, `cases`, `articles` desde `../content` en cada componente que los use.
7. Exporta cada componente como `export function Nombre(...)` (exportación con nombre). `App` sigue siendo `export default function App()`.

## Paso 0.6 — Hook de aparición compartido
Crea `src/motion/useReveal.ts` con EXACTAMENTE este contenido:

```ts
import { useEffect } from 'react';

const SELECTOR = '.reveal, .reveal-title, [data-stagger], [data-reveal]';

export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('revealed'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
```

En `App.tsx`, BORRA el `useEffect` del IntersectionObserver actual y en su lugar llama `useReveal();` al inicio de `App()`. Importa: `import { useReveal } from './motion/useReveal';`.

## Paso 0.7 — Verificación
1. `npm run build` sin errores ni advertencias de TypeScript.
2. Compara con las capturas ANTES: cada sección debe verse IGUAL a 1440×900 y 375×812.
3. Prueba a mano: menú móvil abre y cierra; "Analicemos su caso" abre el formulario (header, hero, cierre, footer y botón móvil); en "¿Qué necesita proteger?" el botón "Hablemos de su situación" abre el formulario con la necesidad precargada; Método avanza con los botones y con la flecha; "Mi expediente" abre el portal; los perfiles abren su ventana; los artículos abren su ventana; los 3 avisos del footer abren su ventana; Esc cierra las ventanas.
4. `grep -rn "IntersectionObserver" src` debe aparecer SOLO en `src/motion/useReveal.ts`.
5. `src/styles.css` NO debe aparecer modificado en `git status`.

## Checklist (márcalo en tu respuesta)
- [ ] Git inicializado, rama `mejoras-vector`, sin push.
- [ ] `src/main.tsx` agrega la clase `js` e importa motion.css y vector.css.
- [ ] 21 archivos en `src/components/` según la tabla.
- [ ] `useReveal` creado y usado; IntersectionObserver solo ahí.
- [ ] Ningún texto ni clase cambió; `styles.css` intacto.
- [ ] Sitio idéntico en escritorio y móvil; todas las interacciones probadas.
- [ ] Build OK, bitácora, commit "Fase 0: base técnica", DETENTE.
