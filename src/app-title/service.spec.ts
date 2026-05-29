import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AppTitleService } from './service.js';
import { AppTitleRepository } from './repository.js';

describe('AppTitleService', () => {
  let service: AppTitleService;
  let mockRepo: AppTitleRepository;

  beforeEach(() => {
    mockRepo = {
      get: vi.fn().mockReturnValue('PolyShopping'),
    } as unknown as AppTitleRepository;

    service = new AppTitleService(mockRepo);
  });

  describe('get', () => {
    it('should return the app title from repository', () => {
      const result = service.get();
      expect(result).toBe('PolyShopping');
      expect(mockRepo.get).toHaveBeenCalledOnce();
    });
  });
});
