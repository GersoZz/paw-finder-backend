import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { env } from './env.js';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

class PrismaSingleton {
  private static instance: PrismaClient;

  private constructor() {}

  static getInstance(): PrismaClient {
    if (globalForPrisma.prisma) {
      PrismaSingleton.instance = globalForPrisma.prisma;
    }

    if (!PrismaSingleton.instance) {
      const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });
      PrismaSingleton.instance = new PrismaClient({ adapter });

      if (process.env.NODE_ENV !== 'production') {
        globalForPrisma.prisma = PrismaSingleton.instance;
      }
    }

    return PrismaSingleton.instance;
  }
}

export const prisma = PrismaSingleton.getInstance();
