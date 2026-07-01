import * as alertRepository from '../repositories/alertRepository.js';
import type { AlertFeedItem } from '../types/index.js';

export async function listAlerts(userId: string): Promise<AlertFeedItem[]> {
  const reports = await alertRepository.listActiveReportsWithViews(userId);

  return reports.map((report) => ({
    id: report.id,
    ownerId: report.ownerId,
    name: report.name,
    species: report.species,
    breed: report.breed,
    description: report.description,
    photoUrl: report.photoUrl,
    lat: report.lat,
    lng: report.lng,
    status: report.status,
    createdAt: report.createdAt,
    viewed: report.alertViews.length > 0,
  }));
}

export function markAlertViewed(userId: string, reportId: string) {
  return alertRepository.markViewed(userId, reportId);
}
