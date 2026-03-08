# Turismo en La Vega

Aplicación web sobre turismo en la provincia de La Vega (República Dominicana) con registro de turistas mediante CRUD.

**Nota:** El ID del turista se genera automáticamente en la base de datos (UUID). El país de origen tiene como valor por defecto "República Dominicana". Si actualizas desde una versión anterior, ejecuta `DROP TABLE turistas;` en PostgreSQL antes de reiniciar el backend.

## Requisitos del sistema

- **Node.js** 18 o superior
- **PostgreSQL** 14 o superior
- **Docker y Docker Compose** (opcional, para ejecutar con contenedores)
- **npm** o **pnpm**

## Estructura del proyecto

```
CRUD/
├── backend/          # API Node.js + TypeScript + PostgreSQL
│   └── src/
│       ├── controllers
│       ├── models
│       ├── routes
│       ├── db.ts
│       └── index.ts
├── frontend/         # React + TypeScript + Vite + TailwindCSS
│   └── src/
│       ├── components
│       ├── services
│       ├── types
│       ├── App.tsx
│       └── main.tsx
└── docker-compose.yml
```

## Instalación de dependencias

### Backend

```bash
cd CRUD/backend
npm install
```

### Frontend

```bash
cd CRUD/frontend
npm install
```

## Levantar el proyecto con Docker

Desde la carpeta `CRUD`:

```bash
docker compose up --build
```

Servicios disponibles:

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001
- **PostgreSQL**: localhost:5432 (usuario: postgres, contraseña: postgres, base: turismo_la_vega)

Para ejecutar en segundo plano:

```bash
docker compose up -d --build
```

## Ejecución en desarrollo (sin Docker)

### 1. Iniciar PostgreSQL

Asegúrese de tener PostgreSQL en ejecución con una base de datos `turismo_la_vega`. Puede crearla con:

```sql
CREATE DATABASE turismo_la_vega;
```

### 2. Iniciar el backend

```bash
cd CRUD/backend
npm run dev
```

El servidor estará en http://localhost:3001

### 3. Iniciar el frontend

En otra terminal:

```bash
cd CRUD/frontend
npm run dev
```

La aplicación estará en http://localhost:5173

### Variables de entorno (desarrollo)

**Backend** (opcional, valores por defecto):

- `DB_HOST` = localhost
- `DB_PORT` = 5432
- `DB_NAME` = turismo_la_vega
- `DB_USER` = postgres
- `DB_PASSWORD` = postgres
- `PORT` = 3001

## Cómo iniciar el proyecto correctamente

1. Si usa Docker: ejecute `docker compose up --build` en la carpeta CRUD.
2. Si usa desarrollo local: inicie PostgreSQL, luego el backend y finalmente el frontend.
3. Abra http://localhost:5173 en el navegador.
4. La tabla de turistas se crea automáticamente al iniciar el backend.

## Funcionalidades

- Información turística sobre La Vega (descripción, historia, lugares)
- Imágenes representativas (Santo Cerro, Salto de Jimenoa)
- Sección de lugares turísticos (Jarabacoa, Salto de Jimenoa, Santo Cerro, Carnaval Vegano)
- Formulario de registro de turistas con 8 campos obligatorios
- CRUD completo: crear, leer, actualizar y eliminar turistas
- Diseño responsivo con TailwindCSS y paleta de colores definida
