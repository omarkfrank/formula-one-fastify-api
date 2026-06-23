import type { FastifyInstance } from 'fastify';

import type { DriversRepository } from '../../drivers/domain/repositories/drivers-repository.js';
import type { RacesRepository } from '../../races/domain/repositories/races-repository.js';
import { CreateRaceResultUseCase } from '../application/use-cases/create-race-result.js';
import { DeleteRaceResultUseCase } from '../application/use-cases/delete-race-result.js';
import { ListRaceResultsByRaceUseCase } from '../application/use-cases/list-race-results-by-race.js';
import type { RaceResultsRepository } from '../domain/repositories/race-results-repository.js';
import { RaceResultsController } from './race-results-controller.js';
import {
  createRaceResultSchema,
  deleteRaceResultSchema,
  listRaceResultsByRaceSchema,
} from './race-results-schemas.js';

export type RaceResultsRoutesDependencies = {
  raceResultsRepository: RaceResultsRepository;
  racesRepository: RacesRepository;
  driversRepository: DriversRepository;
};

// Este módulo recebe três repositórios porque o resultado depende de:
// - corrida existente;
// - piloto existente;
// - resultados já registrados naquela corrida.
export const buildRaceResultsRoutes = ({
  raceResultsRepository,
  racesRepository,
  driversRepository,
}: RaceResultsRoutesDependencies) => {
  return async (app: FastifyInstance): Promise<void> => {
    const createRaceResultUseCase = new CreateRaceResultUseCase(
      raceResultsRepository,
      racesRepository,
      driversRepository,
    );

    const listRaceResultsByRaceUseCase = new ListRaceResultsByRaceUseCase(
      raceResultsRepository,
      racesRepository,
    );

    const deleteRaceResultUseCase = new DeleteRaceResultUseCase(
      raceResultsRepository,
    );

    const raceResultsController = new RaceResultsController(
      createRaceResultUseCase,
      listRaceResultsByRaceUseCase,
      deleteRaceResultUseCase,
    );

    // Endpoint para registrar resultado de corrida.
    app.post('/race-results', {
      schema: createRaceResultSchema,
      handler: raceResultsController.create.bind(raceResultsController),
    });

    // Endpoint mais semântico para listar resultados de uma corrida específica.
    app.get('/races/:raceId/results', {
      schema: listRaceResultsByRaceSchema,
      handler: raceResultsController.listByRace.bind(raceResultsController),
    });

    // Endpoint para remover um resultado específico.
    app.delete('/race-results/:id', {
      schema: deleteRaceResultSchema,
      handler: raceResultsController.delete.bind(raceResultsController),
    });
  };
};
