FROM node:22-alpine AS build
WORKDIR /build

COPY package*.json ./
RUN npm ci --no-audit --no-fund

COPY . .
# 构建期写入默认后端地址（运行期可用 NUXT_API_BASE 覆盖）
ARG NUXT_API_BASE=http://backend:8080
ARG NUXT_CACHE_DIR=/data/cache
ENV NUXT_API_BASE=${NUXT_API_BASE}
ENV NUXT_CACHE_DIR=${NUXT_CACHE_DIR}
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV NODE_OPTIONS=--max-old-space-size=256
ENV HOST=0.0.0.0
ENV PORT=3000
ENV NUXT_CACHE_DIR=/data/cache

RUN addgroup -S app && adduser -S -G app app \
    && mkdir -p /data/cache && chown -R app:app /data /app
COPY --from=build --chown=app:app /build/.output ./.output

USER app
EXPOSE 3000
# Nitro node-server 承载 SSR + ISR 路由缓存
CMD ["node", ".output/server/index.mjs"]
