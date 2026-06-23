import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { RaceResultsRepository } from '../../domain/repositories/race-results-repository.js';

export type DeleteRaceResultInput = {
  id: string;
};

export class DeleteRaceResultUseCase {
  constructor(private readonly raceResultsRepository: RaceResultsRepository) {}

  public async execute(input: DeleteRaceResultInput): Promise<void> {
    const raceResult = await this.raceResultsRepository.findById(input.id);

    if (!raceResult) {
      throw new NotFoundError('Race result not found');
    }

    await this.raceResultsRepository.delete(input.id);
  }
}
