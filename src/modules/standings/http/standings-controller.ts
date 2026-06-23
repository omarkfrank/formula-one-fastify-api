import type { FastifyReply, FastifyRequest } from 'fastify';

import type { GetDriverStandingsUseCase } from '../application/use-cases/get-driver-standings.js';
import type { GetTeamStandingsUseCase } from '../application/use-cases/get-team-standings.js';

export class StandingsController {
  constructor(
    private readonly getDriverStandingsUseCase: GetDriverStandingsUseCase,
    private readonly getTeamStandingsUseCase: GetTeamStandingsUseCase,
  ) {}

  public async getDriverStandings(
    _request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    // Retorna a classificação dos pilotos calculada a partir dos resultados.
    const standings = await this.getDriverStandingsUseCase.execute();

    return reply.status(200).send(standings);
  }

  public async getTeamStandings(
    _request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    // Retorna a classificação das equipes somando os pontos dos seus pilotos.
    const standings = await this.getTeamStandingsUseCase.execute();

    return reply.status(200).send(standings);
  }
}
