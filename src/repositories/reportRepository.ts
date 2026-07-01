import { prisma } from '../config/prisma.js';
import type { PetReport } from '../generated/prisma/client.js';
import { ReportStatus } from '../constants/reportStatus.js';

export function create(data: {
  ownerId: string;
  name: string;
  species: string;
  breed?: string;
  color?: string;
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

export function listActive(): Promise<PetReport[]> {
  return prisma.petReport.findMany({
    where: { status: { in: [ReportStatus.LOST, ReportStatus.SPOTTED] } },
    orderBy: { createdAt: 'desc' },
  });
}

export function updateStatus(id: string, status: ReportStatus): Promise<PetReport> {
  return prisma.petReport.update({ where: { id }, data: { status } });
}

export function searchActive(meta: {
  species?: string;
  breed?: string;
  color?: string;
}): Promise<PetReport[]> {
  return prisma.petReport.findMany({
    where: {
      status: { in: [ReportStatus.LOST, ReportStatus.SPOTTED] },
      ...(meta.species && { species: { equals: meta.species, mode: 'insensitive' } }),
      ...(meta.breed && { breed: { equals: meta.breed, mode: 'insensitive' } }),
      ...(meta.color && { color: { equals: meta.color, mode: 'insensitive' } }),
    },
    orderBy: { createdAt: 'desc' },
  });
}
