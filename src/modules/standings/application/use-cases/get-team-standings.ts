import type { DriversRepository } from '../../../drivers/domain/repositories/drivers-repository.js';
import type { RaceResultsRepository } from '../../../race-results/domain/repositories/race-results-repository.js';
import type { TeamsRepository } from '../../../teams/domain/repositories/teams-repository.js';

export type TeamStanding = {
  position: number;
  teamId: string;
  teamName: string;
  country: string;
  engineSupplier: string;
  points: number;
  wins: number;
  podiums: number;
  races: number;
  drivers: number;
};

type TeamStandingWithoutPosition = Omit<TeamStanding, 'position'>;

type TeamStandingAccumulator = {
  teamId: string;
  points: number;
  wins: number;
  podiums: number;
  races: number;
  driverIds: Set<string>;
};

export class GetTeamStandingsUseCase {
  constructor(
    private readonly raceResultsRepository: RaceResultsRepository,
    private readonly driversRepository: DriversRepository,
    private readonly teamsRepository: TeamsRepository,
  ) {}

  public async execute(): Promise<TeamStanding[]> {
    const raceResults = await this.raceResultsRepository.list();

    // Map usado para agrupar os pontos por equipe.
    // A chave é o teamId e o valor acumula pontos, vitórias, pódios e pilotos.
    const standingsMap = new Map<string, TeamStandingAccumulator>();

    for (const raceResult of raceResults) {
      const result = raceResult.toJSON();

      // Cada resultado pertence a um piloto.
      // Precisamos buscar o piloto para descobrir a equipe vinculada.
      const driver = await this.driversRepository.findById(result.driverId);

      // Caso exista algum resultado antigo apontando para piloto inexistente,
      // ignoramos para manter a classificação consistente.
      if (!driver) {
        continue;
      }

      const driverData = driver.toJSON();

      const currentStanding = standingsMap.get(driverData.teamId) ?? {
        teamId: driverData.teamId,
        points: 0,
        wins: 0,
        podiums: 0,
        races: 0,
        driverIds: new Set<string>(),
      };

      currentStanding.points += result.points;
      currentStanding.races += 1;
      currentStanding.driverIds.add(driverData.id);

      // Vitória da equipe quando qualquer piloto termina em primeiro.
      if (result.position === 1) {
        currentStanding.wins += 1;
      }

      // Pódio da equipe quando qualquer piloto termina entre os três primeiros.
      if (result.position <= 3) {
        currentStanding.podiums += 1;
      }

      standingsMap.set(driverData.teamId, currentStanding);
    }

    const standingsWithoutPosition = await Promise.all(
      Array.from(standingsMap.values()).map(async (standing) => {
        // Busca os dados cadastrais da equipe para enriquecer a resposta.
        const team = await this.teamsRepository.findById(standing.teamId);

        // Se a equipe não existir mais, ignoramos o registro.
        // Futuramente, com banco real, podemos tratar isso com integridade referencial.
        if (!team) {
          return null;
        }

        const teamData = team.toJSON();

        return {
          teamId: teamData.id,
          teamName: teamData.name,
          country: teamData.country,
          engineSupplier: teamData.engineSupplier,
          points: standing.points,
          wins: standing.wins,
          podiums: standing.podiums,
          races: standing.races,
          drivers: standing.driverIds.size,
        };
      }),
    );

    return standingsWithoutPosition
      .filter(
        (standing): standing is TeamStandingWithoutPosition =>
          standing !== null,
      )
      .sort((a, b) => {
        // Critério principal: maior pontuação.
        if (a.points !== b.points) {
          return b.points - a.points;
        }

        // Critério de desempate 1: maior número de vitórias.
        if (a.wins !== b.wins) {
          return b.wins - a.wins;
        }

        // Critério de desempate 2: maior número de pódios.
        if (a.podiums !== b.podiums) {
          return b.podiums - a.podiums;
        }

        // Critério final: ordem alfabética do nome da equipe.
        return a.teamName.localeCompare(b.teamName);
      })
      .map((standing, index) => {
        return {
          position: index + 1,
          ...standing,
        };
      });
  }
}
