# ---------- base ----------
FROM node:20-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

# ---------- deps ----------
FROM base AS deps
RUN apk add --no-cache libc6-compat git python3 make g++
ENV NPM_CONFIG_AUDIT=false NPM_CONFIG_FUND=false
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/package.json
# nếu có shared libs:
#COPY packages/*/package.json packages/*/package.json

# nếu dùng private registry:
# COPY .npmrc .npmrc
RUN npm ci

# ---------- builder ----------
FROM base AS builder
ENV NEXT_DISABLE_ESLINT=1
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY . .
# ❗ chỉ build web, KHÔNG chạy script build ở root
RUN npm --prefix apps/web run build

# ---------- runner (standalone) ----------
FROM node:20-alpine AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app

COPY --from=builder --chown=app:app /app/apps/web/.next/standalone ./
COPY --from=builder --chown=app:app /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=app:app /app/apps/web/public ./apps/web/public

# ✅ Chuẩn bị cache dir khi còn root, rồi chown về app
ENV NEXT_CACHE_DIR=/tmp/next
RUN mkdir -p /tmp/next/cache && chown -R app:app /tmp/next \
 && mkdir -p apps/web/.next/cache && chown -R app:app apps/web/.next

USER app

EXPOSE 3000
CMD ["node", "apps/web/server.js"]
