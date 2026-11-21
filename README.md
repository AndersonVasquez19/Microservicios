# Microservices Platform (NestJS Monorepo)

Plataforma backend distribuida basada en un dominio de comercio electrónico, construida con **NestJS** en estructura **monorepo** y gestionada con **pnpm**.

## Objetivo del proyecto

Implementar una arquitectura de microservicios profesional, segura, escalable y mantenible con comunicación síncrona y asíncrona, separación clara de responsabilidades y propiedad independiente de datos por servicio.

## Arquitectura general

### Aplicaciones (`apps/`)
- **`api-gateway`** *(implementado — aplicación principal)*: Puerta de entrada única para clientes externos, enrutamiento, validación global, manejo centralizado de excepciones, logging estructurado, health checks y documentación OpenAPI.
- **Próximos microservicios planificados**: `auth-service`, `users-service`, `catalog-service`, `inventory-service`, `orders-service`, `payments-service`, `notifications-service`.

### Librerías compartidas (`libs/`)
Espacio reservado para módulos transversales (`common`, `contracts`, `database`, `messaging`, `security`, `observability`) sin compartir entidades internas de ORM entre servicios.

## Tecnologías actuales (Etapa 1: Fundamentos del Monorepo)

- **Framework**: NestJS 12 (`@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`)
- **Lenguaje**: TypeScript 6 (configuración estricta)
- **Gestor de paquetes**: `pnpm@12.21.0` (Workspaces)
- **Configuración y validación**: `@nestjs/config`, `class-validator`, `class-transformer`
- **Salud (Health Checks)**: `@nestjs/terminus`
- **Documentación API**: `@nestjs/swagger`
- **Logging estructurado**: `nestjs-pino`, `pino-http`, `pino-pretty`
- **Calidad y pruebas**: ESLint (Flat Config), Prettier, Jest 30, Supertest

## Requisitos

- **Node.js** `>= 20.19` o `>= 22.12`
- **pnpm** `12.21.0`

## Instalación

```bash
pnpm install
```

## Variables de entorno

Copia el archivo de ejemplo en la raíz (o dentro de `apps/api-gateway/.env`):

```bash
cp .env.example .env
```

Variables disponibles para el API Gateway:

| Variable | Descripción | Valor por defecto |
| --- | --- | --- |
| `NODE_ENV` | Entorno (`development`, `production`, `test`) | `development` |
| `PORT` | Puerto HTTP del API Gateway | `3000` |
| `API_PREFIX` | Prefijo global de rutas | `api` |
| `CORS_ORIGINS` | Orígenes permitidos separados por coma o `*` | `*` |
| `LOG_LEVEL` | Nivel de logging (`fatal`, `error`, `warn`, `info`, `debug`, `trace`) | `info` |

## Comandos principales

```bash
# Desarrollo (watch mode)
pnpm start:dev

# Compilación
pnpm build

# Producción
pnpm start:prod

# Linter (ESLint + Prettier)
pnpm lint

# Formateo manual
pnpm format

# Verificación de tipos TypeScript
pnpm typecheck
```

## Ejecución local y endpoints

Al iniciar `pnpm start:dev`:
- **API Base**: `http://localhost:3000/api/v1`
- **Liveness**: `GET http://localhost:3000/api/v1/health/live`
- **Readiness**: `GET http://localhost:3000/api/v1/health/ready`
- **Swagger UI**: `http://localhost:3000/api/v1/docs` (deshabilitado cuando `NODE_ENV=production`)

## Ejecución de pruebas

```bash
# Pruebas unitarias
pnpm test

# Pruebas unitarias en modo watch
pnpm test:watch

# Cobertura
pnpm test:cov

# Pruebas E2E
pnpm test:e2e
```
