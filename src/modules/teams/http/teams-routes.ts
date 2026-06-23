import type { FastifyInstance } from 'fastify';

import { CreateTeamUseCase } from '../application/use-cases/create-team.js';
import { DeleteTeamUseCase } from '../application/use-cases/delete-team.js';
import { GetTeamByIdUseCase } from '../application/use-cases/get-team-by-id.js';
import { ListTeamsUseCase } from '../application/use-cases/list-teams.js';
import { UpdateTeamUseCase } from '../application/use-cases/update-team.js';
import type { TeamsRepository } from '../domain/repositories/teams-repository.js';
import { TeamsController } from './teams-controller.js';
import {
  createTeamSchema,
  deleteTeamSchema,
  getTeamByIdSchema,
  listTeamsSchema,
  updateTeamSchema,
} from './teams-schemas.js';

export type TeamsRoutesDependencies = {
  teamsRepository: TeamsRepository;
};

// Esta função cria as rotas de Teams recebendo suas dependências por parâmetro.
// Isso evita que o módulo crie o próprio repositório internamente e permite
// compartilhar a mesma instância com outros módulos, como Drivers.
export const buildTeamsRoutes = ({
  teamsRepository,
}: TeamsRoutesDependencies) => {
  return async (app: FastifyInstance): Promise<void> => {
    // Os casos de uso recebem apenas abstrações, não implementações concretas.
    // Esse é um ponto importante para manter a arquitetura limpa e testável.
    const createTeamUseCase = new CreateTeamUseCase(teamsRepository);
    const listTeamsUseCase = new ListTeamsUseCase(teamsRepository);
    const getTeamByIdUseCase = new GetTeamByIdUseCase(teamsRepository);
    const updateTeamUseCase = new UpdateTeamUseCase(teamsRepository);
    const deleteTeamUseCase = new DeleteTeamUseCase(teamsRepository);

    const teamsController = new TeamsController(
      createTeamUseCase,
      listTeamsUseCase,
      getTeamByIdUseCase,
      updateTeamUseCase,
      deleteTeamUseCase,
    );

    app.post('/', {
      schema: createTeamSchema,
      handler: teamsController.create.bind(teamsController),
    });

    app.get('/', {
      schema: listTeamsSchema,
      handler: teamsController.list.bind(teamsController),
    });

    app.get('/:id', {
      schema: getTeamByIdSchema,
      handler: teamsController.getById.bind(teamsController),
    });

    app.put('/:id', {
      schema: updateTeamSchema,
      handler: teamsController.update.bind(teamsController),
    });

    app.delete('/:id', {
      schema: deleteTeamSchema,
      handler: teamsController.delete.bind(teamsController),
    });
  };
};
