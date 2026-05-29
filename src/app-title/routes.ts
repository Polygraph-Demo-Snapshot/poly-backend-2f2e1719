import { FastifyInstance, RouteShorthandOptions } from 'fastify';
import { appTitleService } from './service.js';

export async function appTitleRoutes(fastify: FastifyInstance) {
  const getAppTitleOpts: RouteShorthandOptions = {
    schema: {
      response: {
        200: {
          type: 'string',
        },
      },
    },
  };

  fastify.get('/api/app-title', getAppTitleOpts, async () => {
    return appTitleService.get();
  });
}
