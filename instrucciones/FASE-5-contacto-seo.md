# FASE 5 — Contacto real y SEO local

Requisito: Fase 4 aprobada. Rama `mejoras-vector`.
Datos reales (únicos permitidos): Jesús González Ortega #213, Col. Ferrocarriles Nacionales, Toluca, Edo. Méx., C.P. 50070 · (722) 214-1515 · (722) 214-0006 · contacto@juridicoguadarrama.com.
NO agregues WhatsApp (número pendiente). NO quites el `noindex` de index.html (el sitio sigue en revisión).

## Paso 5.1 — Footer
En `Footer.tsx`, columna CONVERSEMOS, reemplaza `<span className="small">[Contacto y domicilio por validar]</span>` por:

```tsx
<a href="tel:+527222141515">(722) 214-1515</a>
<a href="tel:+527222140006">(722) 214-0006</a>
<a href="mailto:contacto@juridicoguadarrama.com">contacto@juridicoguadarrama.com</a>
<a href="https://www.google.com/maps/search/?api=1&query=Jes%C3%BAs+Gonz%C3%A1lez+Ortega+213+Ferrocarriles+Nacionales+Toluca" target="_blank" rel="noreferrer">Jesús González Ortega #213, Toluca ↗</a>
```

## Paso 5.2 — Mapa en La oficina
En `Office.tsx`, después de `office-gallery`, agrega:

```tsx
<div className="office-map reveal">
  <iframe
    title="Ubicación de Bufete Jurídico Guadarrama en Toluca"
    src="https://www.google.com/maps?q=Jes%C3%BAs+Gonz%C3%A1lez+Ortega+213,+Ferrocarriles+Nacionales,+50070+Toluca&output=embed"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
```

```css
/* === Fase 5: mapa === */
.office-map { margin-top: 40px; aspect-ratio: 16 / 6; border: 1px solid rgba(200, 161, 101, .35); overflow: hidden; }
.office-map iframe { width: 100%; height: 100%; border: 0; filter: grayscale(.6) sepia(.15); }
@media (max-width: 640px) { .office-map { aspect-ratio: 4 / 3; } }
```

## Paso 5.3 — Canales directos en el formulario
En `Contact.tsx`, en el estado inicial (no en la confirmación), justo DESPUÉS del primer `<p>` ("Empecemos por lo esencial…"), agrega:

```tsx
<p className="small contact-direct">También puede llamarnos al <a href="tel:+527222141515">(722) 214-1515</a> o escribirnos a <a href="mailto:contacto@juridicoguadarrama.com">contacto@juridicoguadarrama.com</a>.</p>
```

```css
.contact-direct a { color: #806034; border-bottom: 1px solid currentColor; }
```

El formulario sigue en modo demostración (su backend está en PENDIENTES.md). No cambies sus textos.

## Paso 5.4 — Schema y Open Graph
En `index.html`, dentro de `<head>`, DESPUÉS de la meta description, agrega (sin quitar nada):

```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="es_MX" />
<meta property="og:title" content="BJG México — Inteligencia Jurídica en Acción" />
<meta property="og:description" content="Estrategia, especialización y criterio colegiado para proteger sus decisiones. Toluca, Estado de México. Desde 1979." />
<meta property="og:image" content="/images/hero-equipo.webp" />
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Bufete Jurídico Guadarrama",
  "foundingDate": "1979",
  "telephone": ["+52 722 214 1515", "+52 722 214 0006"],
  "email": "contacto@juridicoguadarrama.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jesús González Ortega #213, Col. Ferrocarriles Nacionales",
    "addressLocality": "Toluca",
    "addressRegion": "Estado de México",
    "postalCode": "50070",
    "addressCountry": "MX"
  }
}
</script>
```

NO agregues `url` ni `sameAs` (dominio y redes pendientes). Mantén `<meta name="robots" content="noindex,nofollow"/>`.

## Paso 5.5 — Verificación
1. Footer con teléfonos, correo y dirección (enlaces funcionan: tel, mailto, mapa en pestaña nueva).
2. Mapa visible en La oficina, cargado de forma diferida.
3. Formulario con los canales directos arriba.
4. Valida el JSON-LD pegando el `<script>` en https://validator.schema.org (o revisa que sea JSON válido con `node -e`).
5. `grep -rn "por validar" src` → sin resultados.
6. Build OK.

## Checklist
- [ ] Footer con datos reales.
- [ ] Mapa en La oficina.
- [ ] Canales directos en el formulario.
- [ ] Open Graph + Schema LegalService; noindex intacto.
- [ ] Build OK, capturas, bitácora, commit "Fase 5: contacto y SEO", DETENTE.
