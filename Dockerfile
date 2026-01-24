FROM node:20-alpine
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .

# Build NestJS
RUN yarn build

# Prisma client will be generated at runtime
CMD ["sh", "-c", "npx prisma generate && node dist/src/main.js"]
