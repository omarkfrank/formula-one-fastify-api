import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { DriversRepository } from '../../../drivers/domain/repositories/drivers-repository.js';
import type { RacesRepository } from '../../../races/domain/repositories/races-repository.js';
import {
  RaceResult,
  type RaceResultProps,
} from '../../domain/entities/race-result.js';
import type { RaceResultsRepository } from '../../domain/repositories/race-results-repository.js';

export type CreateRaceResultInput = {
  raceId: string;
  driverId: string;
  position: number;
};

export class CreateRaceResultUseCase {
  constructor(
    private readonly raceResultsRepository: RaceResultsRepository,
    private readonly racesRepository: RacesRepository,
    private readonly driversRepository: DriversRepository,
  ) {}

  public async execute(input: CreateRaceResultInput): Promise<RaceResultProps> {
    const raceId = input.raceId.trim();
    const driverId = input.driverId.trim();

    if (!raceId || !driverId) {
      throw new BadRequestError('RaceId and driverId are required');
    }

    // A posição precisa ser um número inteiro positivo.
    // Não permitimos posição zero, negativa ou decimal.
    if (!Number.isInteger(input.position) || input.position < 1) {
      throw new BadRequestError('Position must be a positive integer');
    }

    // Regra: só é possível registrar resultado para uma corrida existente.
    const race = await this.racesRepository.findById(raceId);

    if (!race) {
      throw new NotFoundError('Race not found');
    }

    if (!race.active) {
      throw new BadRequestError('Cannot register result for an inactive race');
    }

    // Regra: só é possível registrar resultado para um piloto existente.
    const driver = await this.driversRepository.findById(driverId);

    if (!driver) {
      throw new NotFoundError('Driver not found');
    }

    if (!driver.active) {
      throw new BadRequestError(
        'Cannot register result for an inactive driver',
      );
    }

    // Regra: o mesmo piloto não pode ter dois resultados na mesma corrida.
    const driverAlreadyRegistered =
      await this.raceResultsRepository.findByRaceAndDriver(raceId, driverId);

    if (driverAlreadyRegistered) {
      throw new ConflictError('Driver already has a result for this race');
    }

    // Regra: a mesma posição não pode ser ocupada por dois pilotos na mesma corrida.
    const positionAlreadyRegistered =
      await this.raceResultsRepository.findByRaceAndPosition(
        raceId,
        input.position,
      );

    if (positionAlreadyRegistered) {
      throw new ConflictError('Position already registered for this race');
    }

    const raceResult = RaceResult.create({
      raceId,
      driverId,
      position: input.position,
    });

    await this.raceResultsRepository.create(raceResult);

    return raceResult.toJSON();
  }
}
