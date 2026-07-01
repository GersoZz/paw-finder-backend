import * as reportRepository from '../../repositories/reportRepository.js';
import type { SearchMetadata, SearchResult } from '../../types/index.js';
import type { SearchStrategy } from './SearchStrategy.js';

export class VerifyLostStrategy implements SearchStrategy {
  async search(metadata: SearchMetadata): Promise<SearchResult[]> {
    const reports = await reportRepository.searchActive({
      species: metadata.species,
      breed: metadata.breed,
      color: metadata.color,
    });

    return reports.map((report) => ({
      id: report.id,
      source: 'REPORT',
      name: report.name,
      species: report.species,
      breed: report.breed ?? undefined,
      description: report.description,
      photoUrl: report.photoUrl,
      lat: report.lat,
      lng: report.lng,
    }));
  }
}
