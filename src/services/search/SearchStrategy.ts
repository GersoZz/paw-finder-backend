import type { SearchMetadata, SearchResult } from '../../types/index.js';

export interface SearchStrategy {
  search(metadata: SearchMetadata): Promise<SearchResult[]>;
}
