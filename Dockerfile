# ─── Stage 1: Build ───────────────────────────────────
# Uses Node to install dependencies and build the React app
FROM node:22-alpine AS build

WORKDIR /app

# Copy package files first (Docker layer caching optimization)
# If package.json hasn't changed, npm ci is cached
COPY package*.json ./
RUN npm ci

# Copy source code and build
COPY . .

# Backend URL injected at build time
ARG VITE_API_URL=http://localhost:8080/api
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ─── Stage 2: Serve ───────────────────────────────────
# Uses Caddy to serve static files
# Node image: ~1GB → Caddy Alpine: ~40MB
#
# Why im i using Caddy?
# - Modern web server written in Go, actively maintained
# - Automatic HTTPS via Let's Encrypt (in production)
# - Minimal config (Caddyfile vs nginx.conf)
# - Built-in SPA fallback support
# - Most important, nginx is stopping support.
FROM caddy:2-alpine

# Copy built files from Stage 1
COPY --from=build /app/dist /srv

# Copy Caddy configuration
COPY Caddyfile /etc/caddy/Caddyfile

EXPOSE 80

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile"]
