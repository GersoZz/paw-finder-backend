import * as organizationRepository from '../../repositories/organizationRepository.js';
import type { SearchMetadata, SearchResult } from '../../types/index.js';
import type { SearchStrategy } from './SearchStrategy.js';

export class AdoptionStrategy implements SearchStrategy {
  async search(metadata: SearchMetadata): Promise<SearchResult[]> {
    const organizations = await organizationRepository.search({
      species: metadata.species,
      breed: metadata.breed,
    });

    return organizations.map((org) => ({
      id: org.id,
      source: 'ORGANIZATION',
      name: org.name,
      species: org.species,
      breed: org.breed ?? undefined,
      description: org.description,
      photoUrl: org.photoUrl ?? undefined,
      contact: org.contact,
    }));
  }
}
