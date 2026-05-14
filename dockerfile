# ===========================
# 1️⃣ Build Stage
# ===========================
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (pakai ci biar konsisten)
RUN npm ci

# Copy semua source code ke dalam container
COPY . .
RUN chown -R node:node /app
USER node
# Build Next.js untuk production
RUN npm run build


# ===========================
# 2️⃣ Production Stage
# ===========================
FROM node:18-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

# Set user non-root untuk keamanan
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001
USER nextjs

# Copy hasil build dari stage sebelumnya
COPY --from=builder /app ./

# Expose port yang digunakan (sesuai docker-compose)
EXPOSE 3001

# Jalankan Next.js di mode production
CMD ["npm", "run", "start"]
