
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY packages/shared-types/package*.json ./packages/shared-types/

RUN npm install

COPY packages/shared-types ./packages/shared-types

WORKDIR /app/packages/shared-types
RUN npm run build

CMD ["npm", "run", "build"]
