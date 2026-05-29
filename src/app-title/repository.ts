import { AppTitle } from './types.js';

const title: AppTitle = 'PolyShopping';

export class AppTitleRepository {
  get(): AppTitle {
    return title;
  }
}

export const appTitleRepository = new AppTitleRepository();
