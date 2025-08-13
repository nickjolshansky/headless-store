FROM node:20-slim

RUN npm install -g pnpm

WORKDIR /web

COPY pnpm-lock.yaml* ./
COPY package.json ./
RUN pnpm install

COPY . .

EXPOSE 3000

CMD ["pnpm", "nuxt", "dev"]