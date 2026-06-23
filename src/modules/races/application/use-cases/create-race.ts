import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { Race, type RaceProps } from '../../domain/entities/race.js';
import type { RacesRepository } from '../../domain/repositories/races-repository.js';

export type CreateRaceInput = {
  name: string;
  circuit: string;
  country: string;
  season: number;
  round: number;
  date: string;
};

export class CreateRaceUseCase {
  constructor(private readonly racesRepository: RacesRepository) {}

  public async execute(input: CreateRaceInput): Promise<RaceProps> {
    const name = input.name.trim();
    const circuit = input.circuit.trim();
    const country = input.country.trim();

    if (!name || !circuit || !country) {
      throw new BadRequestError('Name, circuit and country are required');
    }

    // Validação simples de temporada.
    // Mantemos a regra no use case porque ela representa entrada do fluxo de criação.
    if (!Number.isInteger(input.season) || input.season < 1950) {
      throw new BadRequestError('Season must be an integer greater than 1949');
    }

    // A rodada precisa ser um número inteiro positivo.
    if (!Number.isInteger(input.round) || input.round < 1) {
      throw new BadRequestError('Round must be a positive integer');
    }

    const raceDate = new Date(input.date);

    // Date inválida gera "Invalid Date".
    // Essa validação evita persistir datas quebradas no domínio.
    if (Number.isNaN(raceDate.getTime())) {
      throw new BadRequestError('Race date must be a valid date');
    }

    // Regra de negócio:
    // uma temporada não pode ter duas corridas com a mesma rodada.
    const raceAlreadyExists = await this.racesRepository.findBySeasonAndRound(
      input.season,
      input.round,
    );

    if (raceAlreadyExists) {
      throw new ConflictError('Race already exists for this season and round');
    }

    const race = Race.create({
      name,
      circuit,
      country,
      season: input.season,
      round: input.round,
      date: raceDate,
    });

    await this.racesRepository.create(race);

    return race.toJSON();
  }
}
