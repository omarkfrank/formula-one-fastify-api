import type { FastifyReply, FastifyRequest } from 'fastify';

import type {
  CreateRaceInput,
  CreateRaceUseCase,
} from '../application/use-cases/create-race.js';
import type { DeleteRaceUseCase } from '../application/use-cases/delete-race.js';
import type { GetRaceByIdUseCase } from '../application/use-cases/get-race-by-id.js';
import type { ListRacesUseCase } from '../application/use-cases/list-races.js';
import type {
  UpdateRaceInput,
  UpdateRaceUseCase,
} from '../application/use-cases/update-race.js';

type RaceParams = {
  id: string;
};

type CreateRaceRequest = FastifyRequest<{
  Body: CreateRaceInput;
}>;

type GetRaceByIdRequest = FastifyRequest<{
  Params: RaceParams;
}>;

type UpdateRaceRequest = FastifyRequest<{
  Params: RaceParams;
  Body: Omit<UpdateRaceInput, 'id'>;
}>;

type DeleteRaceRequest = FastifyRequest<{
  Params: RaceParams;
}>;

export class RacesController {
  constructor(
    private readonly createRaceUseCase: CreateRaceUseCase,
    private readonly listRacesUseCase: ListRacesUseCase,
    private readonly getRaceByIdUseCase: GetRaceByIdUseCase,
    private readonly updateRaceUseCase: UpdateRaceUseCase,
    private readonly deleteRaceUseCase: DeleteRaceUseCase,
  ) {}

  public async create(
    request: CreateRaceRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    // Controller apenas adapta a requisição HTTP para o caso de uso.
    // Regras de negócio não devem ficar nesta camada.
    const race = await this.createRaceUseCase.execute(request.body);

    return reply.status(201).send(race);
  }

  public async list(
    _request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const races = await this.listRacesUseCase.execute();

    return reply.status(200).send(races);
  }

  public async getById(
    request: GetRaceByIdRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const race = await this.getRaceByIdUseCase.execute({
      id: request.params.id,
    });

    return reply.status(200).send(race);
  }

  public async update(
    request: UpdateRaceRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const race = await this.updateRaceUseCase.execute({
      id: request.params.id,
      ...request.body,
    });

    return reply.status(200).send(race);
  }

  public async delete(
    request: DeleteRaceRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    await this.deleteRaceUseCase.execute({
      id: request.params.id,
    });

    return reply.status(204).send();
  }
}
