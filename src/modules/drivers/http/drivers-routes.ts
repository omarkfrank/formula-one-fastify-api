import type { FastifyInstance } from 'fastify';

import { CreateDriverUseCase } from '../application/use-cases/create-driver.js';
import { DeleteDriverUseCase } from '../application/use-cases/delete-driver.js';
import { GetDriverByIdUseCase } from '../application/use-cases/get-driver-by-id.js';
import { ListDriversUseCase } from '../application/use-cases/list-drivers.js';
import { UpdateDriverUseCase } from '../application/use-cases/update-driver.js';
import type { DriversRepository } from '../domain/repositories/drivers-repository.js';
import type { TeamsRepository } from '../../teams/domain/repositories/teams-repository.js';
import { DriversController } from './drivers-controller.js';
import {
  createDriverSchema,
  deleteDriverSchema,
  getDriverByIdSchema,
  listDriversSchema,
  updateDriverSchema,
} from './drivers-schemas.js';

export type DriversRoutesDependencies = {
  driversRepository: DriversRepository;
  teamsRepository: TeamsRepository;
};

// As rotas recebem dependências externas para manter baixo acoplamento.
// Isso facilita testes e troca futura de InMemoryRepository por banco real.
export const buildDriversRoutes = ({
  driversRepository,
  teamsRepository,
}: DriversRoutesDependencies) => {
  return async (app: FastifyInstance): Promise<void> => {
    const createDriverUseCase = new CreateDriverUseCase(
      driversRepository,
      teamsRepository,
    );

    const listDriversUseCase = new ListDriversUseCase(driversRepository);
    const getDriverByIdUseCase = new GetDriverByIdUseCase(driversRepository);

    const updateDriverUseCase = new UpdateDriverUseCase(
      driversRepository,
      teamsRepository,
    );

    const deleteDriverUseCase = new DeleteDriverUseCase(driversRepository);

    const driversController = new DriversController(
      createDriverUseCase,
      listDriversUseCase,
      getDriverByIdUseCase,
      updateDriverUseCase,
      deleteDriverUseCase,
    );

    app.post('/', {
      schema: createDriverSchema,
      handler: driversController.create.bind(driversController),
    });

    app.get('/', {
      schema: listDriversSchema,
      handler: driversController.list.bind(driversController),
    });

    app.get('/:id', {
      schema: getDriverByIdSchema,
      handler: driversController.getById.bind(driversController),
    });

    app.put('/:id', {
      schema: updateDriverSchema,
      handler: driversController.update.bind(driversController),
    });

    app.delete('/:id', {
      schema: deleteDriverSchema,
      handler: driversController.delete.bind(driversController),
    });
  };
};
