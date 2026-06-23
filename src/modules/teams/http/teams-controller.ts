import type { FastifyReply, FastifyRequest } from 'fastify';

import type {
  CreateTeamInput,
  CreateTeamUseCase,
} from '../application/use-cases/create-team.js';
import type { DeleteTeamUseCase } from '../application/use-cases/delete-team.js';
import type { GetTeamByIdUseCase } from '../application/use-cases/get-team-by-id.js';
import type { ListTeamsUseCase } from '../application/use-cases/list-teams.js';
import type {
  UpdateTeamInput,
  UpdateTeamUseCase,
} from '../application/use-cases/update-team.js';

type TeamParams = {
  id: string;
};

type CreateTeamRequest = FastifyRequest<{
  Body: CreateTeamInput;
}>;

type GetTeamByIdRequest = FastifyRequest<{
  Params: TeamParams;
}>;

type UpdateTeamRequest = FastifyRequest<{
  Params: TeamParams;
  Body: Omit<UpdateTeamInput, 'id'>;
}>;

type DeleteTeamRequest = FastifyRequest<{
  Params: TeamParams;
}>;

export class TeamsController {
  constructor(
    private readonly createTeamUseCase: CreateTeamUseCase,
    private readonly listTeamsUseCase: ListTeamsUseCase,
    private readonly getTeamByIdUseCase: GetTeamByIdUseCase,
    private readonly updateTeamUseCase: UpdateTeamUseCase,
    private readonly deleteTeamUseCase: DeleteTeamUseCase,
  ) {}

  public async create(
    request: CreateTeamRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const team = await this.createTeamUseCase.execute(request.body);

    return reply.status(201).send(team);
  }

  public async list(
    _request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const teams = await this.listTeamsUseCase.execute();

    return reply.status(200).send(teams);
  }

  public async getById(
    request: GetTeamByIdRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const team = await this.getTeamByIdUseCase.execute({
      id: request.params.id,
    });

    return reply.status(200).send(team);
  }

  public async update(
    request: UpdateTeamRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const team = await this.updateTeamUseCase.execute({
      id: request.params.id,
      ...request.body,
    });

    return reply.status(200).send(team);
  }

  public async delete(
    request: DeleteTeamRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    await this.deleteTeamUseCase.execute({
      id: request.params.id,
    });

    return reply.status(204).send();
  }
}
