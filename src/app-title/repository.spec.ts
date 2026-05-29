import { describe, it, expect } from 'vitest';
import { AppTitleRepository, appTitleRepository } from './repository.js';

describe('AppTitleRepository', () => {
  describe('instance', () => {
    it('should return the singleton', () => {
      expect(appTitleRepository).toBeInstanceOf(AppTitleRepository);
    });
  });

  describe('get', () => {
    it('should return the app title', () => {
      const result = appTitleRepository.get();
      expect(result).toBe('PolyShopping');
    });
  });

  describe('new instance', () => {
    it('should create a new repository instance', () => {
      const repo = new AppTitleRepository();
      expect(repo.get()).toBe('PolyShopping');
    });
  });
});
