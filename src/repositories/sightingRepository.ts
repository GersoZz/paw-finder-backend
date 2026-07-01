import { prisma } from '../config/prisma.js';
import type { Sighting } from '../generated/prisma/client.js';

export function create(data: {
  reportId?: string;
  photoUrl: string;
  lat: number;
  lng: number;
  note?: string;
}): Promise<Sighting> {
  return prisma.sighting.create({ data });
}
