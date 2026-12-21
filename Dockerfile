# syntax=docker/dockerfile:1
#
# Roadside Adverts - multi-stage build
# ---------------------------------------------------------------------------
#  1. "build"   : Node builds the Vite bundle.
#  2. "runtime" : the static bundle is served by nginx.
# ---------------------------------------------------------------------------

FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

COPY . .

ARG VITE_STATION_URL=""
ENV VITE_STATION_URL=${VITE_STATION_URL}

RUN npm run build

# ---------------------------------------------------------------------------
# Stage 2 - serve the static bundle
# ---------------------------------------------------------------------------
FROM nginx:1.29-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
