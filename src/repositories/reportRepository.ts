import { prisma } from '../config/prisma.js';
import type { PetReport } from '../generated/prisma/client.js';

export function create(data: {
  ownerId: string;
  name: string;
  species: string;
  breed?: string;
  description: string;
  photoUrl: string;
  lat: number;
  lng: number;
}): Promise<PetReport> {
  return prisma.petReport.create({ data });
}

export function findById(id: string): Promise<PetReport | null> {
  return prisma.petReport.findUnique({ where: { id } });
}

export function listByOwner(ownerId: string): Promise<PetReport[]> {
  return prisma.petReport.findMany({ where: { ownerId }, orderBy: { createdAt: 'desc' } });
}
