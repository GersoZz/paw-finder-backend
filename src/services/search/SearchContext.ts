import { SearchIntent } from '../../constants/searchIntent.js';
import { BadRequestError } from '../../errors/index.js';
import type { SearchMetadata, SearchResult } from '../../types/index.js';
import type { SearchStrategy } from './SearchStrategy.js';

export class SearchContext {
  private strategy: SearchStrategy;

  constructor(intent: SearchIntent) {
    switch (intent) {
      default:
        throw new BadRequestError(`Unknown search intent: ${intent}`);
    }
  }

  search(metadata: SearchMetadata): Promise<SearchResult[]> {
    return this.strategy.search(metadata);
  }
}
