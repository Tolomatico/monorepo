# Scripts útiles para Docker Compose

## IMPORTANTE: Frontend no actualiza automáticamente
El servicio `frontend` usa Vite preview. Si haces cambios en el código:
1. Reconstruye la imagen: `docker-compose up -d --build frontend`
2. O usa el modo desarrollo con hot reload: `docker-compose --profile dev up -d frontend-dev` (puerto 5173)

El frontend ahora usa Vite directamente (sin nginx) en el puerto 3000

# Levantar todos los servicios
docker-compose up -d

# Levantar solo la base de datos
docker-compose up -d db

# Levantar backend y base de datos
docker-compose up -d db backend

# Levantar frontend en modo desarrollo (con hot reload)
docker-compose --profile dev up -d frontend-dev

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Ejecutar comandos en el contenedor del backend
docker-compose exec backend sh

# Ejecutar migraciones de Prisma
docker-compose exec backend npx prisma migrate dev

# Generar cliente de Prisma
docker-compose exec backend npx prisma generate

# Abrir Prisma Studio
docker-compose exec backend npx prisma studio

# Reconstruir todas las imágenes
docker-compose build --no-cache

# Reconstruir solo el frontend (sin cache)
docker-compose build --no-cache frontend

# Reconstruir y levantar el frontend
docker-compose up -d --build frontend

# Reconstruir todo y levantar todos los servicios
docker-compose up -d --build

# Parar todos los servicios
docker-compose down

# Parar y eliminar volúmenes (¡CUIDADO! Esto borra la base de datos)
docker-compose down -v

# Limpiar todo (contenedores, imágenes, volúmenes)
docker-compose down --rmi all --volumes --remove-orphans
