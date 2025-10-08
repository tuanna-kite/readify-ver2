#!/usr/bin/env sh
set -e

# Chờ DB (tùy bạn có muốn đợi hay rely on depends_on + healthcheck)
# apk add --no-cache bash >/dev/null 2>&1 || true
# until node -e "require('net').connect(5432, process.env.DB_HOST || 'db').on('connect', () => process.exit(0)).on('error', () => process.exit(1))"; do
#   echo "Waiting for Postgres..."
#   sleep 2
# done

# Chạy migration TypeORM (JS) sau khi đã build
# ---- Cách 1: nếu bạn có script npm "migration:run"
# npm run migration:run

# ---- Cách 2: gọi CLI trực tiếp (khuyến nghị, ổn định)
# Giả sử bạn có DataSource ở dist như: dist/database/data-source.js
node --import=tsx -e "console.log('skip')" >/dev/null 2>&1 || true
npx typeorm-ts-node-commonjs \
  migration:run \
  -d dist/database/data-source.js

# Start NestJS
node dist/main.js
