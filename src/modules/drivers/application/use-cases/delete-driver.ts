import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { DriversRepository } from '../../domain/repositories/drivers-repository.js';

export type DeleteDriverInput = {
  id: string;
};

export class DeleteDriverUseCase {
  constructor(private readonly driversRepository: DriversRepository) {}

  public async execute(input: DeleteDriverInput): Promise<void> {
    const driver = await this.driversRepository.findById(input.id);

    if (!driver) {
      throw new NotFoundError('Driver not found');
    }

    await this.driversRepository.delete(input.id);
  }
}
