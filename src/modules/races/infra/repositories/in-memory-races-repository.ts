import type { Race } from '../../domain/entities/race.js';
import type { RacesRepository } from '../../domain/repositories/races-repository.js';

export class InMemoryRacesRepository implements RacesRepository {
  // Armazena as corridas em memória durante a execução da API.
  // Esse repositório é simples, mas respeita o mesmo contrato de um banco real.
  private readonly races: Race[] = [];

  public async create(race: Race): Promise<void> {
    this.races.push(race);
  }

  public async findById(id: string): Promise<Race | null> {
    const race = this.races.find((item) => item.id === id);

    return race ?? null;
  }

  public async findBySeasonAndRound(
    season: number,
    round: number,
  ): Promise<Race | null> {
    const race = this.races.find(
      (item) => item.season === season && item.round === round,
    );

    return race ?? null;
  }

  public async list(): Promise<Race[]> {
    return this.races;
  }

  public async update(race: Race): Promise<void> {
    const raceIndex = this.races.findIndex((item) => item.id === race.id);

    if (raceIndex >= 0) {
      this.races[raceIndex] = race;
    }
  }

  public async delete(id: string): Promise<void> {
    const raceIndex = this.races.findIndex((item) => item.id === id);

    if (raceIndex >= 0) {
      this.races.splice(raceIndex, 1);
    }
  }
}
