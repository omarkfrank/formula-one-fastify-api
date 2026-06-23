import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { TeamProps } from '../../domain/entities/team.js';
import type { TeamsRepository } from '../../domain/repositories/teams-repository.js';

export type GetTeamByIdInput = {
  id: string;
};

export class GetTeamByIdUseCase {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  public async execute(input: GetTeamByIdInput): Promise<TeamProps> {
    const team = await this.teamsRepository.findById(input.id);

    if (!team) {
      throw new NotFoundError('Team not found');
    }

    return team.toJSON();
  }
}
