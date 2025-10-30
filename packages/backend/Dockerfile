
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY packages/shared-types/package*.json ./packages/shared-types/
COPY packages/backend/package*.json ./packages/backend/

RUN npm install

COPY packages/shared-types ./packages/shared-types
COPY packages/backend ./packages/backend

WORKDIR /app/packages/shared-types
RUN npm run build

WORKDIR /app/packages/backend

RUN npx prisma generate

EXPOSE 8080

CMD ["sh", "-c", "npx prisma migrate deploy && npm run dev"]
