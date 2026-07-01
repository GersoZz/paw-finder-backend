import { NotFoundError, UnauthorizedError } from '../errors/index.js';
import * as reportRepository from '../repositories/reportRepository.js';
import { stateFactory } from './report-state/stateFactory.js';
import type { ReportStatus } from '../constants/reportStatus.js';
import type { CreateReportDto, ReportStatusAction } from '../types/index.js';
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
    color: data.color,
    description: data.description,
    photoUrl,
    lat: data.lat,
    lng: data.lng,
  });
}

export function listActiveReports(): Promise<PetReport[]> {
  return reportRepository.listActive();
}

export async function getReportById(id: string): Promise<PetReport> {
  const report = await reportRepository.findById(id);
  if (!report) throw new NotFoundError('Report not found');
  return report;
}

export async function changeStatus(
  id: string,
  ownerId: string,
  action: ReportStatusAction,
): Promise<PetReport> {
  const report = await getReportById(id);

  if (report.ownerId !== ownerId) {
    throw new UnauthorizedError('Only the owner can change the report status');
  }

  const state = stateFactory(report.status as ReportStatus);

  const nextStatus =
    action === 'spotted'
      ? state.markSpotted()
      : action === 'reunited'
        ? state.markReunited()
        : state.close();

  return reportRepository.updateStatus(id, nextStatus);
}
