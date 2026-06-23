import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { RacesRepository } from '../../../races/domain/repositories/races-repository.js';
import type { RaceResultProps } from '../../domain/entities/race-result.js';
import type { RaceResultsRepository } from '../../domain/repositories/race-results-repository.js';

export type ListRaceResultsByRaceInput = {
  raceId: string;
};

export class ListRaceResultsByRaceUseCase {
  constructor(
    private readonly raceResultsRepository: RaceResultsRepository,
    private readonly racesRepository: RacesRepository,
  ) {}

  public async execute(
    input: ListRaceResultsByRaceInput,
  ): Promise<RaceResultProps[]> {
    const raceId = input.raceId.trim();

    if (!raceId) {
      throw new BadRequestError('RaceId is required');
    }

    // Antes de listar resultados, validamos se a corrida existe.
    // Isso evita retornar array vazio para uma corrida inválida.
    const race = await this.racesRepository.findById(raceId);

    if (!race) {
      throw new NotFoundError('Race not found');
    }

    const raceResults = await this.raceResultsRepository.listByRace(raceId);

    // Ordena a classificação pela posição final.
    return raceResults
      .map((raceResult) => raceResult.toJSON())
      .sort((a, b) => a.position - b.position);
  }
}
