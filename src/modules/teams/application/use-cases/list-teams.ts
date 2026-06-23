import type { TeamProps } from '../../domain/entities/team.js';
import type { TeamsRepository } from '../../domain/repositories/teams-repository.js';

export class ListTeamsUseCase {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  public async execute(): Promise<TeamProps[]> {
    const teams = await this.teamsRepository.list();

    return teams.map((team) => team.toJSON());
  }
}
