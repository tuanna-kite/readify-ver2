# syntax=docker/dockerfile:1.7

############################
#        BASE LAYER        #
############################
FROM node:20-alpine AS base
WORKDIR /app

############################
#         DEPS LAYER       #
############################
FROM base AS deps
# Toolchain & CA (cho deps native + TLS)
RUN apk add --no-cache ca-certificates libc6-compat git python3 make g++

# Cho phép override registry khi build (mạng chập chờn có thể dùng mirror)
ARG NPM_REGISTRY=https://registry.npmjs.org/

# Cấu hình npm qua biến môi trường (ổn định cho npm v10+)
ENV NPM_CONFIG_REGISTRY=${NPM_REGISTRY} \
    NPM_CONFIG_AUDIT=false \
    NPM_CONFIG_FUND=false \
    NPM_CONFIG_FETCH_RETRIES=5 \
    NPM_CONFIG_FETCH_RETRY_MAXTIMEOUT=120000 \
    NPM_CONFIG_FETCH_RETRY_MINTIMEOUT=20000 \
    NPM_CONFIG_FETCH_TIMEOUT=600000

# Chỉ copy manifest để tối ưu cache
COPY package.json package-lock.json ./
COPY apps/backend/package.json apps/backend/package.json
# Nếu backend dùng shared packages, mở dòng dưới:
# COPY packages/*/package.json packages/*/package.json
# Nếu dùng private registry (GH Packages, Nexus...), bật dòng dưới:
# COPY .npmrc .npmrc

# Cài cả devDependencies để có @nestjs/cli, typescript trong giai đoạn build
RUN --mount=type=cache,id=npm-cache-backend,target=/root/.npm \
    npm ci --include=dev

############################
#       BUILDER LAYER      #
############################
FROM base AS builder
WORKDIR /app

# Mang node_modules + manifest từ layer deps
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json

# Copy source code (apps/backend + packages/* nếu có)
COPY . .

# Build CHỈ backend (script "build" trong apps/backend/package.json = "nest build" hoặc "tsc -p tsconfig.build.json")
RUN npm --prefix apps/backend run build

# Lược bỏ dev deps để runtime gọn nhẹ
RUN npm prune --omit=dev

############################
#        RUNTIME LAYER     #
############################
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3001

RUN apk add --no-cache ca-certificates libc6-compat

# Non-root user
RUN addgroup -S app && adduser -S app -G app
USER app

# Copy artifacts cần thiết cho runtime
COPY --from=builder /app/apps/backend/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/backend/package*.json ./

EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/health', r=>{if(r.statusCode!==200)process.exit(1)})"

CMD ["node", "dist/main.js"]
