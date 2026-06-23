import { BadRequestError } from '../../../../shared/errors/bad-request-error.js';
import { ConflictError } from '../../../../shared/errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/errors/not-found-error.js';
import type { TeamProps } from '../../domain/entities/team.js';
import type { TeamsRepository } from '../../domain/repositories/teams-repository.js';

export type UpdateTeamInput = {
  id: string;
  name?: string;
  country?: string;
  engineSupplier?: string;
  active?: boolean;
};

export class UpdateTeamUseCase {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  public async execute(input: UpdateTeamInput): Promise<TeamProps> {
    const team = await this.teamsRepository.findById(input.id);

    if (!team) {
      throw new NotFoundError('Team not found');
    }

    const name = input.name?.trim();
    const country = input.country?.trim();
    const engineSupplier = input.engineSupplier?.trim();

    if (input.name !== undefined && !name) {
      throw new BadRequestError('Team name cannot be empty');
    }

    if (input.country !== undefined && !country) {
      throw new BadRequestError('Team country cannot be empty');
    }

    if (input.engineSupplier !== undefined && !engineSupplier) {
      throw new BadRequestError('Team engine supplier cannot be empty');
    }

    if (name && name !== team.name) {
      const teamWithSameName = await this.teamsRepository.findByName(name);

      if (teamWithSameName && teamWithSameName.id !== team.id) {
        throw new ConflictError('Team already exists');
      }
    }

    team.update({
      name,
      country,
      engineSupplier,
    });

    if (input.active !== undefined) {
      if (input.active) {
        team.activate();
      } else {
        team.deactivate();
      }
    }

    await this.teamsRepository.update(team);

    return team.toJSON();
  }
}
