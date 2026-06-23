import type { FastifyInstance } from 'fastify';

import type { DriversRepository } from '../../drivers/domain/repositories/drivers-repository.js';
import type { RaceResultsRepository } from '../../race-results/domain/repositories/race-results-repository.js';
import type { TeamsRepository } from '../../teams/domain/repositories/teams-repository.js';
import { GetDriverStandingsUseCase } from '../application/use-cases/get-driver-standings.js';
import { GetTeamStandingsUseCase } from '../application/use-cases/get-team-standings.js';
import { StandingsController } from './standings-controller.js';
import {
  getDriverStandingsSchema,
  getTeamStandingsSchema,
} from './standings-schemas.js';

export type StandingsRoutesDependencies = {
  raceResultsRepository: RaceResultsRepository;
  driversRepository: DriversRepository;
  teamsRepository: TeamsRepository;
};

// Factory de rotas do módulo Standings.
// Recebe dependências externas para manter baixo acoplamento.
export const buildStandingsRoutes = ({
  raceResultsRepository,
  driversRepository,
  teamsRepository,
}: StandingsRoutesDependencies) => {
  return async (app: FastifyInstance): Promise<void> => {
    const getDriverStandingsUseCase = new GetDriverStandingsUseCase(
      raceResultsRepository,
      driversRepository,
      teamsRepository,
    );

    const getTeamStandingsUseCase = new GetTeamStandingsUseCase(
      raceResultsRepository,
      driversRepository,
      teamsRepository,
    );

    const standingsController = new StandingsController(
      getDriverStandingsUseCase,
      getTeamStandingsUseCase,
    );

    // Classificação dos pilotos.
    app.get('/drivers', {
      schema: getDriverStandingsSchema,
      handler: standingsController.getDriverStandings.bind(standingsController),
    });

    // Classificação das equipes.
    app.get('/teams', {
      schema: getTeamStandingsSchema,
      handler: standingsController.getTeamStandings.bind(standingsController),
    });
  };
};
