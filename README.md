# Frontend — Gestión de Créditos (Next.js)

UI para **login**, **registro** y **consulta** de créditos, conectada al backend NestJS (`form-credits`).

## Requisitos

- Backend corriendo en `http://localhost:3000` (API base `http://localhost:3000/api`)
- Node.js 18+

## Paso a paso (correr el frontend)

Desde `form-credits-frontend/`:

1) Variables de entorno

- Si el backend corre en `localhost:3000`, no necesitas cambiar nada (ya está en `.env`).
- Si cambia el backend, crea `.env.local` (o edita `.env`) y define:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

2) Instalar dependencias

```bash
npm install
```

3) Ejecutar (dev)

```bash
npm run dev
```

Abrir `http://localhost:3001` (el frontend usa 3001 para no chocar con el backend en 3000).

## Login (JWT)

La app muestra una pantalla de login.

- Usuario/contraseña por defecto: `admin` / `admin`
- Se configura en el backend con `AUTH_USERNAME` y `AUTH_PASSWORD`

## Qué hace la UI

- **Login**: obtiene `access_token` desde `POST /api/auth/login` y lo guarda en `localStorage`.
- **Registro**: `POST /api/credits` con `Authorization: Bearer <token>`.
- **Consulta**: `GET /api/credits?filter=&sortBy=&order=` con `Authorization: Bearer <token>`.
- Si el backend responde **401**, limpia el token y vuelve a mostrar login.
