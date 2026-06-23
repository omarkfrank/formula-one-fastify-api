import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import { Driver, type DriverProps } from '../../domain/entities/driver.js';
import type { DriversRepository } from '../../domain/repositories/drivers-repository.js';
import type { TeamsRepository } from '../../../teams/domain/repositories/teams-repository.js';

export type CreateDriverInput = {
  name: string;
  number: number;
  nationality: string;
  teamId: string;
};

export class CreateDriverUseCase {
  constructor(
    private readonly driversRepository: DriversRepository,
    private readonly teamsRepository: TeamsRepository,
  ) {}

  public async execute(input: CreateDriverInput): Promise<DriverProps> {
    const name = input.name.trim();
    const nationality = input.nationality.trim();
    const teamId = input.teamId.trim();

    if (!name || !nationality || !teamId) {
      throw new BadRequestError('Name, nationality and teamId are required');
    }

    // Regra de domínio: número do piloto precisa estar em uma faixa válida.
    // A Fórmula 1 usa números de 1 a 99 para pilotos.
    if (
      !Number.isInteger(input.number) ||
      input.number < 1 ||
      input.number > 99
    ) {
      throw new BadRequestError(
        'Driver number must be an integer between 1 and 99',
      );
    }

    const team = await this.teamsRepository.findById(teamId);

    if (!team) {
      throw new NotFoundError('Team not found');
    }

    if (!team.active) {
      throw new BadRequestError(
        'Driver cannot be assigned to an inactive team',
      );
    }

    const driverWithSameNumber = await this.driversRepository.findByNumber(
      input.number,
    );

    if (driverWithSameNumber) {
      throw new ConflictError('Driver number already exists');
    }

    const driver = Driver.create({
      name,
      number: input.number,
      nationality,
      teamId,
    });

    await this.driversRepository.create(driver);

    return driver.toJSON();
  }
}
