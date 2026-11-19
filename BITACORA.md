# Bitácora — BJG México (carpeta "Guadarrama Mexico")

- 2026-11-19 (Claude): Código copiado desde karlozvx25/BJG-M-xico (main, commit 10023af). Se crearon GEMINI.md, AGENTS.md, BRIEF-MAESTRO.md, PROMPT-MAESTRO.md, PENDIENTES.md e instrucciones/FASE-0 a FASE-5. Siguiente: Fase 0.
- 2026-11-19 (Antigravity): Fase 0 completada.
  - Qué se hizo:
    - Inicialización de git, vinculación con remote origin, creación de rama `mejoras-vector` y commit inicial de instrucciones de Vector Inside.
    - `npm ci` y verificación de build inicial.
    - Capturas previas tomadas en 1440×900 y 375×812 en `docs/capturas/fase-0/antes/`.
    - Agregada clase `js` en `<html>` e imports de estilos en `src/main.tsx`.
    - Creados tokens de movimiento en `src/styles/motion.css` y base de `src/styles/vector.css`.
    - Modularización de `src/App.tsx` en 21 componentes en `src/components/` sin cambios en textos, atributos ni clases.
    - Creado hook de revelación `src/motion/useReveal.ts` y eliminación de observer local en `App.tsx`.
    - Capturas posteriores tomadas en `docs/capturas/fase-0/despues/` (hashes SHA256 idénticos a las previas).
    - Verificación programática y manual de todas las interacciones (menú móvil, modales de contacto, precarga de necesidad, navegación de Método BJG, expediente demo, perfiles, artículos, avisos legales, cierre con Escape).
  - Archivos tocados:
    - Modificados: `src/main.tsx`, `src/App.tsx`, `BITACORA.md`
    - Creados: `src/styles/motion.css`, `src/styles/vector.css`, `src/motion/useReveal.ts`, 21 componentes en `src/components/`, capturas en `docs/capturas/fase-0/`
    - Intacto: `src/styles.css`
  - Dudas o bloqueos: Ninguno. Se restauraron archivos de `public/images/` para mantener coincidencia exacta con `origin/main`.
