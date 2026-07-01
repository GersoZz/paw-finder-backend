import * as sightingRepository from '../repositories/sightingRepository.js';
import * as reportRepository from '../repositories/reportRepository.js';
import { stateFactory } from './report-state/stateFactory.js';
import { ReportStatus } from '../constants/reportStatus.js';
import type { CreateSightingDto } from '../types/index.js';
import type { Sighting } from '../generated/prisma/client.js';
import { uploadImage } from '../utils/uploadImage.js';

export async function createSighting(data: CreateSightingDto, photoBuffer: Buffer): Promise<Sighting> {
  const photoUrl = await uploadImage(photoBuffer);

  const sighting = await sightingRepository.create({
    reportId: data.reportId,
    photoUrl,
    lat: data.lat,
    lng: data.lng,
    note: data.note,
  });

  if (data.reportId) {
    const report = await reportRepository.findById(data.reportId);
    if (report?.status === ReportStatus.LOST) {
      const state = stateFactory(report.status as ReportStatus);
      const nextStatus = state.markSpotted();
      await reportRepository.updateStatus(report.id, nextStatus);
    }
  }

  return sighting;
}
