import type { FastifyInstance } from 'fastify';

import { CreateRaceUseCase } from '../application/use-cases/create-race.js';
import { DeleteRaceUseCase } from '../application/use-cases/delete-race.js';
import { GetRaceByIdUseCase } from '../application/use-cases/get-race-by-id.js';
import { ListRacesUseCase } from '../application/use-cases/list-races.js';
import { UpdateRaceUseCase } from '../application/use-cases/update-race.js';
import type { RacesRepository } from '../domain/repositories/races-repository.js';
import { RacesController } from './races-controller.js';
import {
  createRaceSchema,
  deleteRaceSchema,
  getRaceByIdSchema,
  listRacesSchema,
  updateRaceSchema,
} from './races-schemas.js';

export type RacesRoutesDependencies = {
  racesRepository: RacesRepository;
};

// Factory de rotas do módulo Races.
// Receber dependências por parâmetro evita acoplamento com implementações concretas.
export const buildRacesRoutes = ({
  racesRepository,
}: RacesRoutesDependencies) => {
  return async (app: FastifyInstance): Promise<void> => {
    const createRaceUseCase = new CreateRaceUseCase(racesRepository);
    const listRacesUseCase = new ListRacesUseCase(racesRepository);
    const getRaceByIdUseCase = new GetRaceByIdUseCase(racesRepository);
    const updateRaceUseCase = new UpdateRaceUseCase(racesRepository);
    const deleteRaceUseCase = new DeleteRaceUseCase(racesRepository);

    const racesController = new RacesController(
      createRaceUseCase,
      listRacesUseCase,
      getRaceByIdUseCase,
      updateRaceUseCase,
      deleteRaceUseCase,
    );

    app.post('/', {
      schema: createRaceSchema,
      handler: racesController.create.bind(racesController),
    });

    app.get('/', {
      schema: listRacesSchema,
      handler: racesController.list.bind(racesController),
    });

    app.get('/:id', {
      schema: getRaceByIdSchema,
      handler: racesController.getById.bind(racesController),
    });

    app.put('/:id', {
      schema: updateRaceSchema,
      handler: racesController.update.bind(racesController),
    });

    app.delete('/:id', {
      schema: deleteRaceSchema,
      handler: racesController.delete.bind(racesController),
    });
  };
};
