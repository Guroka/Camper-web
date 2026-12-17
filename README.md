# Welcome to your AI Studio project

This project was built with AI Studio.

## Development

Prefer working locally? You need Node.js and npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploy en Netlify

El proyecto usa TanStack Start con el adaptador oficial de Netlify
(`@netlify/vite-plugin-tanstack-start`, ver `vite.config.ts`).
El build genera el sitio en `dist/client/` y la función SSR en `.netlify/v1/functions/`.

1. En Netlify, elige **Add new site → Import an existing project** y conecta este repositorio de GitHub.
2. Netlify lee `netlify.toml`: comando `npm run build` y directorio de publicación `dist/client`.
3. No hacen falta variables de entorno para el despliegue actual.
4. Pulsa **Deploy site**.

Si cambias el comando o el directorio de publicación en la interfaz de Netlify,
asegúrate de mantener los mismos valores que en `netlify.toml`.
