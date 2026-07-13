FROM oven/bun:1 AS base
WORKDIR /app

FROM base AS install
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile

FROM base AS install-prod
COPY package.json bun.lock* ./
RUN bun install --production --frozen-lockfile

FROM install AS dev
COPY . .
CMD ["bun", "run", "dev"]

FROM install AS builder
COPY . .
RUN bun run build

FROM base AS release
COPY --from=install-prod /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package.json ./

USER bun

EXPOSE 3000

CMD ["bun", "run", "start"]
