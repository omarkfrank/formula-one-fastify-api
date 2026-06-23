import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { DriverProps } from '../../domain/entities/driver.js';
import type { DriversRepository } from '../../domain/repositories/drivers-repository.js';
import type { TeamsRepository } from '../../../teams/domain/repositories/teams-repository.js';

export type UpdateDriverInput = {
  id: string;
  name?: string;
  number?: number;
  nationality?: string;
  teamId?: string;
  active?: boolean;
};

export class UpdateDriverUseCase {
  constructor(
    private readonly driversRepository: DriversRepository,
    private readonly teamsRepository: TeamsRepository,
  ) {}

  public async execute(input: UpdateDriverInput): Promise<DriverProps> {
    const driver = await this.driversRepository.findById(input.id);

    if (!driver) {
      throw new NotFoundError('Driver not found');
    }

    const name = input.name?.trim();
    const nationality = input.nationality?.trim();
    const teamId = input.teamId?.trim();

    if (input.name !== undefined && !name) {
      throw new BadRequestError('Driver name cannot be empty');
    }

    if (input.nationality !== undefined && !nationality) {
      throw new BadRequestError('Driver nationality cannot be empty');
    }

    if (input.teamId !== undefined && !teamId) {
      throw new BadRequestError('Driver teamId cannot be empty');
    }

    if (
      input.number !== undefined &&
      (!Number.isInteger(input.number) || input.number < 1 || input.number > 99)
    ) {
      throw new BadRequestError(
        'Driver number must be an integer between 1 and 99',
      );
    }

    if (input.number !== undefined && input.number !== driver.number) {
      const driverWithSameNumber = await this.driversRepository.findByNumber(
        input.number,
      );

      if (driverWithSameNumber && driverWithSameNumber.id !== driver.id) {
        throw new ConflictError('Driver number already exists');
      }
    }

    if (teamId && teamId !== driver.teamId) {
      const team = await this.teamsRepository.findById(teamId);

      if (!team) {
        throw new NotFoundError('Team not found');
      }

      if (!team.active) {
        throw new BadRequestError(
          'Driver cannot be assigned to an inactive team',
        );
      }

      driver.changeTeam(teamId);
    }

    driver.updateProfile({
      name,
      nationality,
    });

    if (input.number !== undefined) {
      driver.changeNumber(input.number);
    }

    if (input.active !== undefined) {
      if (input.active) {
        driver.activate();
      } else {
        driver.deactivate();
      }
    }

    await this.driversRepository.update(driver);

    return driver.toJSON();
  }
}
