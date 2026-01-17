/* eslint-disable prettier/prettier */
import { defineConfig, env } from 'prisma/config';
import 'dotenv/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    // ADD THIS LINE BELOW
    seed: 'ts-node ./prisma/seed.ts', 
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});