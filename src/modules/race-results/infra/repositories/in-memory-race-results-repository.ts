import type { RaceResult } from '../../domain/entities/race-result.js';
import type { RaceResultsRepository } from '../../domain/repositories/race-results-repository.js';

export class InMemoryRaceResultsRepository implements RaceResultsRepository {
  // Armazena os resultados em memória durante a execução da aplicação.
  // Como ainda não temos banco real, os dados somem ao reiniciar o servidor.
  private readonly raceResults: RaceResult[] = [];

  public async create(raceResult: RaceResult): Promise<void> {
    this.raceResults.push(raceResult);
  }

  public async findById(id: string): Promise<RaceResult | null> {
    const raceResult = this.raceResults.find((item) => item.id === id);

    return raceResult ?? null;
  }

  public async findByRaceAndDriver(
    raceId: string,
    driverId: string,
  ): Promise<RaceResult | null> {
    const raceResult = this.raceResults.find(
      (item) => item.raceId === raceId && item.driverId === driverId,
    );

    return raceResult ?? null;
  }

  public async findByRaceAndPosition(
    raceId: string,
    position: number,
  ): Promise<RaceResult | null> {
    const raceResult = this.raceResults.find(
      (item) => item.raceId === raceId && item.position === position,
    );

    return raceResult ?? null;
  }

  public async list(): Promise<RaceResult[]> {
    // Retorna todos os resultados cadastrados.
    // Essa consulta permite calcular classificação geral dos pilotos.
    return this.raceResults;
  }

  public async listByRace(raceId: string): Promise<RaceResult[]> {
    return this.raceResults.filter((item) => item.raceId === raceId);
  }

  public async delete(id: string): Promise<void> {
    const raceResultIndex = this.raceResults.findIndex(
      (item) => item.id === id,
    );

    if (raceResultIndex >= 0) {
      this.raceResults.splice(raceResultIndex, 1);
    }
  }
}
