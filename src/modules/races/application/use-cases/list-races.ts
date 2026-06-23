import type { RaceProps } from '../../domain/entities/race.js';
import type { RacesRepository } from '../../domain/repositories/races-repository.js';

export class ListRacesUseCase {
  constructor(private readonly racesRepository: RacesRepository) {}

  public async execute(): Promise<RaceProps[]> {
    const races = await this.racesRepository.list();

    // Retorna os dados ordenados por temporada e rodada.
    // Isso melhora a experiência da API sem colocar regra de apresentação no controller.
    return races
      .map((race) => race.toJSON())
      .sort((a, b) => {
        if (a.season !== b.season) {
          return a.season - b.season;
        }

        return a.round - b.round;
      });
  }
}
