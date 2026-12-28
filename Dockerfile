FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG SAFEMIGRATE_BACKEND_URL=https://caring-consideration-production-16f7c195.up.railway.app
ENV SAFEMIGRATE_BACKEND_URL=$SAFEMIGRATE_BACKEND_URL
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ARG SAFEMIGRATE_BACKEND_URL=https://caring-consideration-production-16f7c195.up.railway.app
ENV SAFEMIGRATE_BACKEND_URL=$SAFEMIGRATE_BACKEND_URL
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["sh", "-c", "npx next start --hostname 0.0.0.0 --port ${PORT:-3000}"]
