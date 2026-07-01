import { SearchIntent } from '../../constants/searchIntent.js';
import { BadRequestError } from '../../errors/index.js';
import type { SearchMetadata, SearchResult } from '../../types/index.js';
import type { SearchStrategy } from './SearchStrategy.js';
import { VerifyLostStrategy } from './VerifyLostStrategy.js';

export class SearchContext {
  private strategy: SearchStrategy;

  constructor(intent: SearchIntent) {
    switch (intent) {
      case SearchIntent.VERIFY_LOST:
        this.strategy = new VerifyLostStrategy();
        break;
      default:
        throw new BadRequestError(`Unknown search intent: ${intent}`);
    }
  }

  search(metadata: SearchMetadata): Promise<SearchResult[]> {
    return this.strategy.search(metadata);
  }
}
