import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { RacesRepository } from '../../domain/repositories/races-repository.js';

export type DeleteRaceInput = {
  id: string;
};

export class DeleteRaceUseCase {
  constructor(private readonly racesRepository: RacesRepository) {}

  public async execute(input: DeleteRaceInput): Promise<void> {
    const race = await this.racesRepository.findById(input.id);

    if (!race) {
      throw new NotFoundError('Race not found');
    }

    // Neste momento a corrida pode ser removida diretamente.
    // Na etapa de resultados, podemos bloquear exclusão se ela possuir resultados.
    await this.racesRepository.delete(input.id);
  }
}
