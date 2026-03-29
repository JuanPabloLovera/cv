# Proyecto CV web para Vercel

Sitio profesional responsive basado en Next.js con App Router, listo para editar y desplegar en Vercel.

## Qué incluye

- Diseño responsive para móvil, tablet y escritorio
- Estructura clara para propuesta de valor, casos, stack y trayectoria
- Metadata SEO básica
- JSON-LD tipo `Person`
- Proyecto simple, sin dependencias visuales innecesarias

## Archivos principales

- `app/page.tsx` → contenido del sitio
- `app/globals.css` → estilos responsive
- `app/layout.tsx` → metadata global

## Personalización rápida

Edita estos valores en `app/page.tsx`:

- `contacts.email`
- `contacts.whatsapp`
- textos de casos reales
- timeline real
- stack real si quieres ajustarlo

## CV PDF

Si quieres agregar un CV descargable:

1. coloca tu PDF en `/public`
2. cambia el botón correspondiente en `app/page.tsx`

## Ejecutar localmente

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000`

## Build de producción

```bash
npm run build
npm start
```

## Desplegar en Vercel

### Opción 1: con Git

1. sube este proyecto a GitHub/GitLab/Bitbucket
2. impórtalo en Vercel
3. Vercel detectará Next.js automáticamente

### Opción 2: con CLI

```bash
npm i -g vercel
vercel --prod
```

## Recomendación antes de publicar

- reemplazar placeholders de contacto
- agregar casos tuyos reales
- conectar PDF real
- revisar dominio final
