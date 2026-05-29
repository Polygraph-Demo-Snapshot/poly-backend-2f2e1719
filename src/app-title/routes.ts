import { FastifyInstance } from 'fastify';
import { appTitleService } from './service.js';

export async function appTitleRoutes(fastify: FastifyInstance) {
  fastify.get('/api/app-title', async (_request, reply) => {
    reply.type('application/json');
    return JSON.stringify(appTitleService.get());
  });
}
