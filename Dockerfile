# Stage 1: Builder
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .

# Generate Prisma client before build
RUN npx prisma generate

# Build NestJS app
RUN yarn build

# Stage 2: Runner
FROM node:20-alpine AS runner
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --production --frozen-lockfile

# Copy Prisma client and built app from builder
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/dist ./dist

CMD ["node", "dist/src/main.js"]
