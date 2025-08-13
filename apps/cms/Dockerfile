FROM node:20-slim

RUN apt-get update \
    && apt-get install -y python3 make g++ sqlite3 \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g pnpm

WORKDIR /cms

COPY package.json ./

RUN pnpm install && pnpm approve-builds

COPY . .

RUN pnpm rebuild better-sqlite3

EXPOSE 1337

CMD ["pnpm", "strapi", "develop"]
