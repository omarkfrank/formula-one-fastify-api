import type { Race } from '../entities/race.js';

export interface RacesRepository {
  create(race: Race): Promise<void>;
  findById(id: string): Promise<Race | null>;
  findBySeasonAndRound(season: number, round: number): Promise<Race | null>;
  list(): Promise<Race[]>;
  update(race: Race): Promise<void>;
  delete(id: string): Promise<void>;
}
