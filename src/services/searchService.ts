import { SearchContext } from './search/SearchContext.js';
import type { SearchIntent } from '../constants/searchIntent.js';
import type { SearchMetadata, SearchResult } from '../types/index.js';

export function search(intent: SearchIntent, metadata: SearchMetadata): Promise<SearchResult[]> {
  const context = new SearchContext(intent);
  return context.search(metadata);
}
