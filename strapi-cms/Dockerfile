# ============================================
# Multi-Stage Dockerfile for Strapi CMS v5
# ============================================
#
# Optimized for production deployment.
# Uses multi-stage builds for minimal image size.
# ============================================

# ============================================
# Stage 1: Build
# ============================================
FROM node:22-alpine AS build

# Install native dependencies required by Strapi plugins
RUN apk add --no-cache \
    build-base \
    gcc \
    autoconf \
    automake \
    zlib-dev \
    libpng-dev \
    vips-dev

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
ARG PUBLIC_URL
ENV PUBLIC_URL=${PUBLIC_URL}

WORKDIR /opt/

# Copy package files
COPY package.json package-lock.json ./
RUN npm ci

WORKDIR /opt/app
# Copy source code
COPY . .

# Build the Strapi admin and server
RUN npm run build

# Remove development dependencies and build caches to minimize image size
WORKDIR /opt/
RUN npm prune --omit=dev
RUN rm -rf /opt/app/.cache

# ============================================
# Stage 2: Production Runtime
# ============================================
FROM node:22-alpine

# Install native runtime dependencies (only libvips required by sharp, no compilation tools)
RUN apk add --no-cache vips-dev

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /opt/app

# Copy necessary files from the build stage
COPY --from=build /opt/node_modules ./node_modules
COPY --from=build /opt/app ./

ENV PATH /opt/node_modules/.bin:$PATH

# Create non-root user and set permissions
RUN mkdir -p /opt/app/public/uploads /opt/app/.cache \
    && chown -R node:node /opt/app/public/uploads /opt/app/.cache
USER node

# Expose port
EXPOSE 1337

# Start Strapi
CMD ["npm", "run", "start"]
