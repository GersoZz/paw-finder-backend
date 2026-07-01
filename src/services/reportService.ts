import * as reportRepository from '../repositories/reportRepository.js';
import type { CreateReportDto } from '../types/index.js';
import type { PetReport } from '../generated/prisma/client.js';
import { uploadImage } from '../utils/uploadImage.js';

export async function createReport(
  ownerId: string,
  data: CreateReportDto,
  photoBuffer: Buffer,
): Promise<PetReport> {
  const photoUrl = await uploadImage(photoBuffer);

  return reportRepository.create({
    ownerId,
    name: data.name,
    species: data.species,
    breed: data.breed,
    description: data.description,
    photoUrl,
    lat: data.lat,
    lng: data.lng,
  });
}
