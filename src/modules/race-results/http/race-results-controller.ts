import type { FastifyReply, FastifyRequest } from 'fastify';

import type {
  CreateRaceResultInput,
  CreateRaceResultUseCase,
} from '../application/use-cases/create-race-result.js';
import type { DeleteRaceResultUseCase } from '../application/use-cases/delete-race-result.js';
import type { ListRaceResultsByRaceUseCase } from '../application/use-cases/list-race-results-by-race.js';

type RaceParams = {
  raceId: string;
};

type RaceResultParams = {
  id: string;
};

type CreateRaceResultRequest = FastifyRequest<{
  Body: CreateRaceResultInput;
}>;

type ListRaceResultsByRaceRequest = FastifyRequest<{
  Params: RaceParams;
}>;

type DeleteRaceResultRequest = FastifyRequest<{
  Params: RaceResultParams;
}>;

export class RaceResultsController {
  constructor(
    private readonly createRaceResultUseCase: CreateRaceResultUseCase,
    private readonly listRaceResultsByRaceUseCase: ListRaceResultsByRaceUseCase,
    private readonly deleteRaceResultUseCase: DeleteRaceResultUseCase,
  ) {}

  public async create(
    request: CreateRaceResultRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    // Controller adapta a entrada HTTP para o use case.
    // Regras de negócio ficam na camada de aplicação/domínio.
    const raceResult = await this.createRaceResultUseCase.execute(request.body);

    return reply.status(201).send(raceResult);
  }

  public async listByRace(
    request: ListRaceResultsByRaceRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const raceResults = await this.listRaceResultsByRaceUseCase.execute({
      raceId: request.params.raceId,
    });

    return reply.status(200).send(raceResults);
  }

  public async delete(
    request: DeleteRaceResultRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    await this.deleteRaceResultUseCase.execute({
      id: request.params.id,
    });

    return reply.status(204).send();
  }
}
