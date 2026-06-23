import Fastify from 'fastify';

import { buildDriversRoutes } from './modules/drivers/http/drivers-routes.js';
import { buildRaceResultsRoutes } from './modules/race-results/http/race-results-routes.js';
import { buildRacesRoutes } from './modules/races/http/races-routes.js';
import { buildStandingsRoutes } from './modules/standings/http/standings-routes.js';
import { buildTeamsRoutes } from './modules/teams/http/teams-routes.js';
import { repositories } from './shared/container/repositories.js';
import { NotFoundError } from './shared/errors/not-found-error.js';
import { errorHandler } from './shared/http/error-handler.js';
import { registerSwagger } from './shared/http/swagger.js';

export const app = Fastify({
  logger: true,
});

// Handler global de erros.
// Centraliza respostas de erro conhecidas e inesperadas em um formato único.
app.setErrorHandler(errorHandler);

// Swagger/OpenAPI.
// Precisa ser registrado antes das rotas para conseguir mapear os schemas
// dos endpoints que serão adicionados na aplicação.
await registerSwagger(app);

app.register(
  buildTeamsRoutes({
    teamsRepository: repositories.teamsRepository,
  }),
  {
    prefix: '/api/v1/teams',
  },
);

app.register(
  buildDriversRoutes({
    driversRepository: repositories.driversRepository,
    teamsRepository: repositories.teamsRepository,
  }),
  {
    prefix: '/api/v1/drivers',
  },
);

app.register(
  buildRacesRoutes({
    racesRepository: repositories.racesRepository,
  }),
  {
    prefix: '/api/v1/races',
  },
);

// Race Results usa prefixo /api/v1 porque possui rotas em dois formatos:
// - /api/v1/race-results
// - /api/v1/races/:raceId/results
app.register(
  buildRaceResultsRoutes({
    raceResultsRepository: repositories.raceResultsRepository,
    racesRepository: repositories.racesRepository,
    driversRepository: repositories.driversRepository,
  }),
  {
    prefix: '/api/v1',
  },
);

// Standings centraliza consultas calculadas a partir dos resultados.
app.register(
  buildStandingsRoutes({
    raceResultsRepository: repositories.raceResultsRepository,
    driversRepository: repositories.driversRepository,
    teamsRepository: repositories.teamsRepository,
  }),
  {
    prefix: '/api/v1/standings',
  },
);

// Handler para qualquer rota não encontrada.
// Deve ficar depois do registro dos módulos principais.
app.setNotFoundHandler((request) => {
  throw new NotFoundError(`Route ${request.method} ${request.url} not found`);
});

app.get('/api/v1/health', {
  schema: {
    tags: ['Health'],
    summary: 'Health check',
    description: 'Verifica se a API está online e respondendo.',
    response: {
      200: {
        type: 'object',
        properties: {
          status: { type: 'string' },
          service: { type: 'string' },
          version: { type: 'string' },
        },
      },
    },
  },
  handler: async () => {
    return {
      status: 'ok',
      service: 'formula-one-fastify-api',
      version: '1.0.0',
    };
  },
});
