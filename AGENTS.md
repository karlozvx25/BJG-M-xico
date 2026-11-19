# Agente del proyecto — BJG México (carpeta "Guadarrama Mexico")

Eres el agente de desarrollo de este proyecto. Claude (Vector Inside) te da las instrucciones y revisa tu trabajo. Gonzalo Gutiérrez aprueba.

## Antes de cualquier tarea, lee en este orden
1. `GEMINI.md` (este archivo).
2. `BRIEF-MAESTRO.md`.
3. `PROMPT-MAESTRO.md`.
4. El archivo de la fase que se te pida, dentro de `instrucciones/`.
5. Las últimas entradas de `BITACORA.md`.

## Reglas que NUNCA se rompen
1. Ejecuta SOLO la fase que se te pidió. Al terminarla, DETENTE y espera. No adelantes trabajo de otra fase.
2. Haz EXACTAMENTE lo que dice la instrucción. No "mejores", no reinterpretes, no agregues nada que no esté escrito. Si algo no está claro o no se puede hacer tal cual, NO improvises: escribe la duda en `BITACORA.md` y detente.
3. NO cambies ningún texto visible del sitio, salvo los que la instrucción indique literalmente.
4. NO inventes datos: nombres, cifras, cargos, testimonios, casos, teléfonos, fechas. Si falta un dato, va a `PENDIENTES.md`.
5. NO agregues dependencias a `package.json`. NO cambies versiones. Solo se permiten herramientas temporales con `npx --yes` cuando la fase lo diga.
6. NO edites `src/styles.css` (el CSS original minificado). Todo CSS nuevo va en `src/styles/vector.css` o `src/styles/motion.css`, como indique la fase.
7. NO edites `README.md` ni los archivos de `docs/` del repositorio original.
8. NO borres archivos, salvo que la fase lo indique por nombre.
9. NO hagas `git push`, NO cambies de rama fuera de lo indicado, NO hagas merge ni rebase. Solo `git add` y `git commit` en la rama `mejoras-vector` al cerrar cada fase.
10. NO toques nada del proyecto BJG USA ni de otras carpetas de Antigravity, salvo COPIAR los archivos que la fase indique desde `../JGuadarramaMex/`.
11. Respeta la accesibilidad existente: enlace "Saltar al contenido", foco visible, `aria-*`, diálogos nativos.
12. Todo movimiento debe desactivarse con `prefers-reduced-motion: reduce`: el contenido queda visible y quieto.
13. El contenido debe verse completo aunque JavaScript no cargue: los estados ocultos iniciales solo se aplican bajo `html.js`.

## Al cerrar CADA fase (obligatorio)
1. `npm run build` → 0 errores. Si falla, corrígelo SIN salirte de la fase.
2. Revisa en el navegador (npm run dev) a 1440×900 y 375×812. Toma capturas de las secciones tocadas. Si puedes guardarlas, ponlas en `docs/capturas/fase-N/` (N = número de fase); si no, adjúntalas en tu respuesta.
3. Recorre el checklist de la fase y márcalo en tu respuesta, punto por punto.
4. Agrega una entrada en `BITACORA.md` con: fecha, fase, qué hiciste (lista), archivos tocados, dudas o bloqueos.
5. `git add -A && git commit -m "Fase N: <título de la fase>"` en la rama `mejoras-vector`.
6. DETENTE. Escribe: "Fase N terminada. Esperando revisión."
