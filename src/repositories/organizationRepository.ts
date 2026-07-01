import { prisma } from '../config/prisma.js';
import type { Organization } from '../generated/prisma/client.js';

export function search(meta: { species?: string; breed?: string }): Promise<Organization[]> {
  return prisma.organization.findMany({
    where: {
      ...(meta.species && { species: { equals: meta.species, mode: 'insensitive' } }),
      ...(meta.breed && { breed: { equals: meta.breed, mode: 'insensitive' } }),
    },
    orderBy: { createdAt: 'desc' },
  });
}
