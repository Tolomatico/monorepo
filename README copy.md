# Monorepo - Sistema de Gestión de Órdenes


## Link Demo 

https://www.loom.com/share/07e55e6185e348bca838518a21d2a386

## Opción 1: Con Docker

```bash
# Levantar todos los servicios
docker-compose up -d
```

## Opción 2: Sin Docker

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar shared-types
npm run build -w @myorg/shared-types

# 3. Configurar PostgreSQL
cd packages/backend
docker-compose up -d db
cd ../..

# 4. Configurar variables de entorno
cp .env-template .env
cp packages/backend/.env-template packages/backend/.env
cp packages/frontend/.env-template packages/frontend/.env

# 5. Configurar base de datos
cd packages/backend
npm run prisma:generate
npm run prisma:migrate

# 6. Levantar backend
npm run dev

# 7. Levantar frontend
cd ../frontend
npm run dev
```

##  Cargar Seed ( opcional )
```bash
# Desde packages/backend
cd packages/backend
npm run prisma:seed

# Usando Prisma directamente
npx prisma db seed
```