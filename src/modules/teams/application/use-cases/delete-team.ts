import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { TeamsRepository } from '../../domain/repositories/teams-repository.js';

export type DeleteTeamInput = {
  id: string;
};

export class DeleteTeamUseCase {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  public async execute(input: DeleteTeamInput): Promise<void> {
    const team = await this.teamsRepository.findById(input.id);

    if (!team) {
      throw new NotFoundError('Team not found');
    }

    await this.teamsRepository.delete(input.id);
  }
}
