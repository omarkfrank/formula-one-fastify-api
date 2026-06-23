import type { FastifyReply, FastifyRequest } from 'fastify';

import type {
  CreateDriverInput,
  CreateDriverUseCase,
} from '../application/use-cases/create-driver.js';
import type { DeleteDriverUseCase } from '../application/use-cases/delete-driver.js';
import type { GetDriverByIdUseCase } from '../application/use-cases/get-driver-by-id.js';
import type { ListDriversUseCase } from '../application/use-cases/list-drivers.js';
import type {
  UpdateDriverInput,
  UpdateDriverUseCase,
} from '../application/use-cases/update-driver.js';

type DriverParams = {
  id: string;
};

type CreateDriverRequest = FastifyRequest<{
  Body: CreateDriverInput;
}>;

type GetDriverByIdRequest = FastifyRequest<{
  Params: DriverParams;
}>;

type UpdateDriverRequest = FastifyRequest<{
  Params: DriverParams;
  Body: Omit<UpdateDriverInput, 'id'>;
}>;

type DeleteDriverRequest = FastifyRequest<{
  Params: DriverParams;
}>;

export class DriversController {
  constructor(
    private readonly createDriverUseCase: CreateDriverUseCase,
    private readonly listDriversUseCase: ListDriversUseCase,
    private readonly getDriverByIdUseCase: GetDriverByIdUseCase,
    private readonly updateDriverUseCase: UpdateDriverUseCase,
    private readonly deleteDriverUseCase: DeleteDriverUseCase,
  ) {}

  public async create(
    request: CreateDriverRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    // Controller deve apenas adaptar HTTP para aplicação.
    // Regras de negócio ficam no use case, não aqui.
    const driver = await this.createDriverUseCase.execute(request.body);

    return reply.status(201).send(driver);
  }

  public async list(
    _request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const drivers = await this.listDriversUseCase.execute();

    return reply.status(200).send(drivers);
  }

  public async getById(
    request: GetDriverByIdRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const driver = await this.getDriverByIdUseCase.execute({
      id: request.params.id,
    });

    return reply.status(200).send(driver);
  }

  public async update(
    request: UpdateDriverRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    const driver = await this.updateDriverUseCase.execute({
      id: request.params.id,
      ...request.body,
    });

    return reply.status(200).send(driver);
  }

  public async delete(
    request: DeleteDriverRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    await this.deleteDriverUseCase.execute({
      id: request.params.id,
    });

    return reply.status(204).send();
  }
}
