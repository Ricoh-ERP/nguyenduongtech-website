# ============================================
# Multi-Stage Dockerfile for Next.js Frontend
# Optimized for minimum size and ultra-fast builds using BuildKit cache mounts.
# ============================================

# ============================================
# Stage 1: Dependencies installer
# ============================================
FROM node:22-alpine AS deps
# Install libc6-compat for native dependencies if needed
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy dependency definition files
COPY package.json package-lock.json* ./

# Clean installation utilizing build cache for npm directory to avoid re-downloads
RUN --mount=type=cache,target=/root/.npm npm ci

# ============================================
# Stage 2: Builder
# ============================================
FROM node:22-alpine AS builder
WORKDIR /app

# Leverage the node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source files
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

# Build application
RUN npm run build

# ============================================
# Stage 3: Runner (Production)
# ============================================
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=4444
ENV HOSTNAME="0.0.0.0"

# Create nextjs system user and group for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy public directory
COPY --from=builder /app/public ./public

# Copy built standalone folder (built specifically for Docker deployment) and static assets
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

EXPOSE 4444

USER nextjs

CMD ["node", "server.js"]
