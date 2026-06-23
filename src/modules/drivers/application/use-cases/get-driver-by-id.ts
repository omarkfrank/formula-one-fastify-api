import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { DriverProps } from '../../domain/entities/driver.js';
import type { DriversRepository } from '../../domain/repositories/drivers-repository.js';

export type GetDriverByIdInput = {
  id: string;
};

export class GetDriverByIdUseCase {
  constructor(private readonly driversRepository: DriversRepository) {}

  public async execute(input: GetDriverByIdInput): Promise<DriverProps> {
    const driver = await this.driversRepository.findById(input.id);

    if (!driver) {
      throw new NotFoundError('Driver not found');
    }

    return driver.toJSON();
  }
}
