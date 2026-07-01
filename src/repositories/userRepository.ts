import { prisma } from '../config/prisma.js';
import type { User } from '../generated/prisma/client.js';

export function findByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { email } });
}

export function create(data: { email: string; password: string; name: string }): Promise<User> {
  return prisma.user.create({ data });
}
