# Instalación y ejecución

## Requisitos

- Node.js 22.12 o superior; `.nvmrc` propone la línea 22.
- npm y Git.
- Navegador moderno.

No hay `.env`, API keys, servicios externos, base de datos o login que configurar para ver el prototipo.

## Primera instalación

```bash
git clone https://github.com/karlozvx25/BJG-M-xico.git
cd BJG-M-xico
npm ci
npm run dev
```

Con nvm instalado, ejecutar `nvm install` y `nvm use` antes de `npm ci`.

Abrir la dirección impresa por Vite, normalmente http://127.0.0.1:5173/. La terminal debe permanecer abierta. Para detener el servidor, usar Ctrl+C. Si el puerto está ocupado, usar la dirección alternativa que muestre Vite.

## Actualizar una copia

Guardar o confirmar cambios locales antes de actualizar.

```bash
git pull --ff-only
npm ci
npm run dev
```

## Compilar y verificar

```bash
npm run build
npm run preview
```

El build ejecuta `tsc -b && vite build` y genera `dist/`. Preview sirve normalmente http://127.0.0.1:4173/. No abrir `index.html` con doble clic: el desarrollo necesita Vite y las rutas de recursos se resuelven desde el servidor.

## Publicación estática

Configuración para un hosting compatible:

| Campo | Valor |
| --- | --- |
| Raíz | Raíz del repositorio |
| Instalación | `npm ci` |
| Build | `npm run build` |
| Carpeta de salida | `dist` |
| Node | 22.12 o superior |
| Variables de entorno | Ninguna para el prototipo |

Publicar el contenido de `dist/`; no usar `npm run dev` ni `vite preview` como servicio de producción. El proveedor y dominio todavía no están seleccionados. El proyecto usa rutas `/images/...`; servirlo en la raíz del dominio. Un subdirectorio requiere adaptar las rutas y el `base` de Vite.

`noindex,nofollow` se mantiene mientras sea una demo. Retirarlo sólo tras aprobar la publicación institucional. El formulario y seguimiento seguirán siendo demostraciones hasta desarrollar las integraciones.

## Resolución de problemas

| Problema | Solución |
| --- | --- |
| `package.json` no existe | Entrar a la raíz correcta y actualizar la rama `main` |
| Error de Node | Ejecutar `node -v` y utilizar Node 22.12+ |
| `npm ci` no termina | Revisar conexión al registro npm y consistencia de `package-lock.json`; no eliminar el lockfile como primera solución |
| Localhost no responde | Mantener la terminal abierta y revisar el puerto impreso |
| Faltan fotos o logo | Confirmar presencia de `public/images/` y mayúsculas de los nombres |
| No se anima el logo | Comprobar movimiento reducido y el botón Repetir secuencia |
| El formulario no manda correo | Es una simulación sin backend |
| El portal no pide contraseña | Es una demostración con información ficticia |

## Archivo que debe editar cada disciplina

- Textos: `src/content.ts` y secciones de `src/App.tsx`.
- Diseño: `src/styles.css`.
- Fotografías y logo: `public/images/`.
- Componentes y comportamiento: `src/App.tsx`.
- Entrada y fuentes: `src/main.tsx`.
- Arquitectura: [ARQUITECTURA.md](ARQUITECTURA.md).
