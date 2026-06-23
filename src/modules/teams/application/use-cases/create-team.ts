import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { Team, type TeamProps } from '../../domain/entities/team.js';
import type { TeamsRepository } from '../../domain/repositories/teams-repository.js';

export type CreateTeamInput = {
  name: string;
  country: string;
  engineSupplier: string;
};

export class CreateTeamUseCase {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  public async execute(input: CreateTeamInput): Promise<TeamProps> {
    const name = input.name.trim();
    const country = input.country.trim();
    const engineSupplier = input.engineSupplier.trim();

    if (!name || !country || !engineSupplier) {
      throw new BadRequestError(
        'Name, country and engine supplier are required',
      );
    }

    const teamAlreadyExists = await this.teamsRepository.findByName(name);

    if (teamAlreadyExists) {
      throw new ConflictError('Team already exists');
    }

    const team = Team.create({
      name,
      country,
      engineSupplier,
    });

    await this.teamsRepository.create(team);

    return team.toJSON();
  }
}
