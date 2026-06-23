import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { RaceProps } from '../../domain/entities/race.js';
import type { RacesRepository } from '../../domain/repositories/races-repository.js';

export type GetRaceByIdInput = {
  id: string;
};

export class GetRaceByIdUseCase {
  constructor(private readonly racesRepository: RacesRepository) {}

  public async execute(input: GetRaceByIdInput): Promise<RaceProps> {
    const race = await this.racesRepository.findById(input.id);

    if (!race) {
      throw new NotFoundError('Race not found');
    }

    return race.toJSON();
  }
}
