import type { DriversRepository } from '../../../drivers/domain/repositories/drivers-repository.js';
import type { RaceResultsRepository } from '../../../race-results/domain/repositories/race-results-repository.js';
import type { TeamsRepository } from '../../../teams/domain/repositories/teams-repository.js';

export type DriverStanding = {
  position: number;
  driverId: string;
  driverName: string;
  nationality: string;
  teamId: string;
  teamName: string;
  points: number;
  wins: number;
  podiums: number;
  races: number;
};

type DriverStandingWithoutPosition = Omit<DriverStanding, 'position'>;

type DriverStandingAccumulator = {
  driverId: string;
  points: number;
  wins: number;
  podiums: number;
  races: number;
};

export class GetDriverStandingsUseCase {
  constructor(
    private readonly raceResultsRepository: RaceResultsRepository,
    private readonly driversRepository: DriversRepository,
    private readonly teamsRepository: TeamsRepository,
  ) {}

  public async execute(): Promise<DriverStanding[]> {
    const raceResults = await this.raceResultsRepository.list();

    // Map usado para agrupar todos os resultados por piloto.
    // A chave é o driverId e o valor acumula pontos, vitórias, pódios e corridas.
    const standingsMap = new Map<string, DriverStandingAccumulator>();

    for (const raceResult of raceResults) {
      const result = raceResult.toJSON();

      const currentStanding = standingsMap.get(result.driverId) ?? {
        driverId: result.driverId,
        points: 0,
        wins: 0,
        podiums: 0,
        races: 0,
      };

      currentStanding.points += result.points;
      currentStanding.races += 1;

      // Vitória: posição final igual a 1.
      if (result.position === 1) {
        currentStanding.wins += 1;
      }

      // Pódio: posições 1, 2 ou 3.
      if (result.position <= 3) {
        currentStanding.podiums += 1;
      }

      standingsMap.set(result.driverId, currentStanding);
    }

    const standingsWithoutPosition = await Promise.all(
      Array.from(standingsMap.values()).map(async (standing) => {
        // Busca dados cadastrais do piloto para enriquecer a resposta.
        // Se algum resultado antigo apontar para piloto inexistente, ignoramos.
        const driver = await this.driversRepository.findById(standing.driverId);

        if (!driver) {
          return null;
        }

        const driverData = driver.toJSON();

        // Busca a equipe atual do piloto.
        // Caso a equipe não seja encontrada, usamos um valor seguro.
        const team = await this.teamsRepository.findById(driverData.teamId);

        return {
          driverId: driverData.id,
          driverName: driverData.name,
          nationality: driverData.nationality,
          teamId: driverData.teamId,
          teamName: team?.name ?? 'Unknown Team',
          points: standing.points,
          wins: standing.wins,
          podiums: standing.podiums,
          races: standing.races,
        };
      }),
    );

    return standingsWithoutPosition
      .filter(
        (standing): standing is DriverStandingWithoutPosition =>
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

        // Critério final: ordem alfabética.
        return a.driverName.localeCompare(b.driverName);
      })
      .map((standing, index) => {
        return {
          position: index + 1,
          ...standing,
        };
      });
  }
}
