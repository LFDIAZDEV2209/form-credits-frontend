# Frontend — Gestión de Créditos (FYA)

Next.js 16 + React 19 + Tailwind. Conectado al backend NestJS (`form-credits`).

## Requisitos

- Backend corriendo en `http://localhost:3000` (API en `/api/credits` y `/api/auth/login`).
- Registro y consulta están protegidos con JWT. Al abrir la app se muestra login; por defecto usuario `admin` / contraseña `admin` (configurable en el backend).

## Variables de entorno

Opcional: crear `.env.local` a partir de `.env.local.example` si el backend no está en `localhost:3000`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Ejecución

```bash
npm install
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001). El puerto 3001 evita conflicto con el backend (3000).

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
