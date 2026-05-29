import { AppTitle } from './types.js';
import { AppTitleRepository, appTitleRepository } from './repository.js';

export class AppTitleService {
  constructor(private repo: AppTitleRepository = appTitleRepository) {}

  get(): AppTitle {
    return this.repo.get();
  }
}

export const appTitleService = new AppTitleService();
