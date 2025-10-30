FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY packages/shared-types/package*.json ./packages/shared-types/
COPY packages/frontend/package*.json ./packages/frontend/

RUN npm install

COPY packages/shared-types ./packages/shared-types
COPY packages/frontend ./packages/frontend

WORKDIR /app/packages/shared-types
RUN npm run build

WORKDIR /app/packages/frontend
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
