import { describe, it, expect, vi, beforeEach } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import { appTitleRoutes } from './routes.js';

vi.mock('./service.js', () => ({
  appTitleService: {
    get: vi.fn().mockReturnValue('PolyShopping'),
  },
}));

describe('AppTitle Routes', () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    await app.register(appTitleRoutes);
    await app.ready();
  });

  describe('GET /api/app-title', () => {
    it('should return the app title', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/app-title',
      });

      expect(response.statusCode).toBe(200);
      expect(response.body).toBe('"PolyShopping"');
      expect(JSON.parse(response.body)).toBe('PolyShopping');
    });
  });
});
