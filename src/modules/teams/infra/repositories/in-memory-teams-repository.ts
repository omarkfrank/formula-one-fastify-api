import type { Team } from '../../domain/entities/team.js';
import type { TeamsRepository } from '../../domain/repositories/teams-repository.js';

export class InMemoryTeamsRepository implements TeamsRepository {
  private readonly teams: Team[] = [];

  public async create(team: Team): Promise<void> {
    this.teams.push(team);
  }

  public async findById(id: string): Promise<Team | null> {
    const team = this.teams.find((item) => item.id === id);

    return team ?? null;
  }

  public async findByName(name: string): Promise<Team | null> {
    const normalizedName = this.normalize(name);

    const team = this.teams.find(
      (item) => this.normalize(item.name) === normalizedName,
    );

    return team ?? null;
  }

  public async list(): Promise<Team[]> {
    return this.teams;
  }

  public async update(team: Team): Promise<void> {
    const teamIndex = this.teams.findIndex((item) => item.id === team.id);

    if (teamIndex >= 0) {
      this.teams[teamIndex] = team;
    }
  }

  public async delete(id: string): Promise<void> {
    const teamIndex = this.teams.findIndex((item) => item.id === id);

    if (teamIndex >= 0) {
      this.teams.splice(teamIndex, 1);
    }
  }

  private normalize(value: string): string {
    return value.trim().toLowerCase();
  }
}
