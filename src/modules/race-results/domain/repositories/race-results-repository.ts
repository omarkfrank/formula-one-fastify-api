import type { RaceResult } from '../entities/race-result.js';

export interface RaceResultsRepository {
  create(raceResult: RaceResult): Promise<void>;
  findById(id: string): Promise<RaceResult | null>;
  findByRaceAndDriver(
    raceId: string,
    driverId: string,
  ): Promise<RaceResult | null>;
  findByRaceAndPosition(
    raceId: string,
    position: number,
  ): Promise<RaceResult | null>;

  // Lista todos os resultados cadastrados.
  // Esse método será usado pelo módulo de standings para calcular rankings.
  list(): Promise<RaceResult[]>;

  listByRace(raceId: string): Promise<RaceResult[]>;
  delete(id: string): Promise<void>;
}
