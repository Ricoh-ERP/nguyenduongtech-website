# syntax=docker/dockerfile:1.7

# Next standalone output contains the traced server bundle and runtime packages.
# Keep source, build tooling, and package-manager files in the builder only.
FROM node:22-alpine AS base

WORKDIR /app

FROM base AS deps
RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json ./

RUN --mount=type=cache,id=nd-system-npm-cache,target=/root/.npm,sharing=locked \
    npm ci --no-audit --no-fund

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build-time environment variables (Next.js inlines NEXT_PUBLIC_ variables)
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

ARG NEXT_PUBLIC_STRAPI_URL
ARG NEXT_PUBLIC_STRAPI_API_TOKEN
ARG NEXT_PUBLIC_SERVER_URL
ARG NEXT_PUBLIC_RECAPTCHA_SITE_KEY
ARG NEXT_PUBLIC_CHAT_WS_URL

ENV NEXT_PUBLIC_STRAPI_URL=${NEXT_PUBLIC_STRAPI_URL}
ENV NEXT_PUBLIC_STRAPI_API_TOKEN=${NEXT_PUBLIC_STRAPI_API_TOKEN}
ENV NEXT_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL}
ENV NEXT_PUBLIC_RECAPTCHA_SITE_KEY=${NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
ENV NEXT_PUBLIC_CHAT_WS_URL=${NEXT_PUBLIC_CHAT_WS_URL}

# Validate required build-time args are present
RUN if [ -z "$NEXT_PUBLIC_STRAPI_URL" ]; then \
      echo "❌ NEXT_PUBLIC_STRAPI_URL build arg is required" && exit 1; \
    fi && \
    if [ -z "$NEXT_PUBLIC_STRAPI_API_TOKEN" ]; then \
      echo "❌ NEXT_PUBLIC_STRAPI_API_TOKEN build arg is required" && exit 1; \
    fi && \
    if [ -z "$NEXT_PUBLIC_SERVER_URL" ]; then \
      echo "❌ NEXT_PUBLIC_SERVER_URL build arg is required" && exit 1; \
    fi && \
    if [ -z "$NEXT_PUBLIC_RECAPTCHA_SITE_KEY" ]; then \
      echo "❌ NEXT_PUBLIC_RECAPTCHA_SITE_KEY build arg is required" && exit 1; \
    fi

RUN --mount=type=cache,id=nd-system-next-cache,target=/app/.next/cache,sharing=locked \
    npm run build && \
    mkdir -p .next/standalone/public && \
    cp -a public/. .next/standalone/public/ && \
    rm -rf .next/standalone/.next/cache

FROM base AS runner

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=4444
ENV HOSTNAME="0.0.0.0"

# Create nextjs system user and group for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy only the standalone server bundle, traced runtime packages, public assets,
# and browser assets. No application source tree or development dependencies.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

EXPOSE 4444

USER nextjs

CMD ["node", "server.js"]
