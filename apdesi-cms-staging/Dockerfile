# ---- Builder: install deps + build admin ----
FROM node:20-alpine AS builder

# build deps for some node modules (sharp/others may need gcc/python)
RUN apk add --no-cache python3 make g++ git

WORKDIR /srv/app

# copy package manifests + patches so patch-package runs during npm ci
COPY package.json package-lock.json* ./ 

# copy patches dir (if present)
COPY patches ./patches

# install all deps (dev + prod) so build works
RUN npm ci

# copy source
COPY . .

# run patch-package (postinstall in package.json) and build admin
RUN npm run build

# remove dev dependencies to keep runtime image smaller
RUN npm prune --production

# ---- Runtime: production image ----
FROM node:20-alpine AS runtime

# ca certs for outbound TLS + small essentials
RUN apk add --no-cache ca-certificates

# create non-root user for security
RUN addgroup -S strapi && adduser -S -G strapi strapi

WORKDIR /srv/app

# copy app code + production node_modules + built admin from builder
COPY --from=builder /srv/app /srv/app

# adjust ownership
RUN chown -R strapi:strapi /srv/app

USER strapi

ENV NODE_ENV=production
ENV PORT=3005

EXPOSE 3005

# Start Strapi
CMD ["node", "node_modules/@strapi/strapi/bin/strapi.js", "start"]
