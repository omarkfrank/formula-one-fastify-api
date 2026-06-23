import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { RaceProps } from '../../domain/entities/race.js';
import type { RacesRepository } from '../../domain/repositories/races-repository.js';

export type UpdateRaceInput = {
  id: string;
  name?: string;
  circuit?: string;
  country?: string;
  season?: number;
  round?: number;
  date?: string;
  active?: boolean;
};

export class UpdateRaceUseCase {
  constructor(private readonly racesRepository: RacesRepository) {}

  public async execute(input: UpdateRaceInput): Promise<RaceProps> {
    const race = await this.racesRepository.findById(input.id);

    if (!race) {
      throw new NotFoundError('Race not found');
    }

    const name = input.name?.trim();
    const circuit = input.circuit?.trim();
    const country = input.country?.trim();

    if (input.name !== undefined && !name) {
      throw new BadRequestError('Race name cannot be empty');
    }

    if (input.circuit !== undefined && !circuit) {
      throw new BadRequestError('Race circuit cannot be empty');
    }

    if (input.country !== undefined && !country) {
      throw new BadRequestError('Race country cannot be empty');
    }

    if (
      input.season !== undefined &&
      (!Number.isInteger(input.season) || input.season < 1950)
    ) {
      throw new BadRequestError('Season must be an integer greater than 1949');
    }

    if (
      input.round !== undefined &&
      (!Number.isInteger(input.round) || input.round < 1)
    ) {
      throw new BadRequestError('Round must be a positive integer');
    }

    let raceDate: Date | undefined;

    if (input.date !== undefined) {
      raceDate = new Date(input.date);

      if (Number.isNaN(raceDate.getTime())) {
        throw new BadRequestError('Race date must be a valid date');
      }
    }

    // Quando season ou round forem alterados, precisamos validar duplicidade.
    // Caso nenhum dos dois seja enviado, mantemos os valores atuais da entidade.
    const nextSeason = input.season ?? race.season;
    const nextRound = input.round ?? race.round;

    const seasonOrRoundChanged =
      nextSeason !== race.season || nextRound !== race.round;

    if (seasonOrRoundChanged) {
      const raceWithSameSeasonAndRound =
        await this.racesRepository.findBySeasonAndRound(nextSeason, nextRound);

      if (
        raceWithSameSeasonAndRound &&
        raceWithSameSeasonAndRound.id !== race.id
      ) {
        throw new ConflictError(
          'Race already exists for this season and round',
        );
      }
    }

    race.update({
      name,
      circuit,
      country,
      season: input.season,
      round: input.round,
      date: raceDate,
    });

    if (input.active !== undefined) {
      if (input.active) {
        race.activate();
      } else {
        race.deactivate();
      }
    }

    await this.racesRepository.update(race);

    return race.toJSON();
  }
}
