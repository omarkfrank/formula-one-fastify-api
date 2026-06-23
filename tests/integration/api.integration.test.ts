import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';

import { app } from '../../src/app.js';

type TeamResponse = {
  id: string;
  name: string;
  country: string;
  engineSupplier: string;
  active: boolean;
};

type DriverResponse = {
  id: string;
  name: string;
  number: number;
  nationality: string;
  teamId: string;
  active: boolean;
};

type RaceResponse = {
  id: string;
  name: string;
  circuit: string;
  country: string;
  season: number;
  round: number;
  active: boolean;
};

type RaceResultResponse = {
  id: string;
  raceId: string;
  driverId: string;
  position: number;
  points: number;
};

type ErrorResponse = {
  statusCode: number;
  code: string;
  message: string;
  path: string;
  timestamp: string;
};

type DriverStandingResponse = {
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

type TeamStandingResponse = {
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

// Fecha a instância do Fastify ao final dos testes.
// Isso evita processo aberto após a execução do test runner.
after(async () => {
  await app.close();
});

describe('Formula One Fastify API - Integration Flow', () => {
  let teamId = '';
  let driverId = '';
  let raceId = '';

  it('should return API health status', async () => {
    // app.inject executa uma requisição HTTP diretamente na instância Fastify,
    // sem subir servidor real e sem usar a porta 3333.
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/health',
    });

    assert.equal(response.statusCode, 200);

    const body = response.json<{
      status: string;
      service: string;
      version: string;
    }>();

    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'formula-one-fastify-api');
    assert.equal(body.version, '1.0.0');
  });

  it('should create a team', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/teams',
      payload: {
        name: 'McLaren Formula 1 Team',
        country: 'United Kingdom',
        engineSupplier: 'Mercedes',
      },
    });

    assert.equal(response.statusCode, 201);

    const body = response.json<TeamResponse>();

    assert.equal(body.name, 'McLaren Formula 1 Team');
    assert.equal(body.country, 'United Kingdom');
    assert.equal(body.engineSupplier, 'Mercedes');
    assert.equal(body.active, true);
    assert.equal(typeof body.id, 'string');

    // Guardamos o id para usar nos próximos testes.
    // Como o repositório é in-memory, esse dado existe apenas neste processo.
    teamId = body.id;
  });

  it('should not create duplicated team', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/teams',
      payload: {
        name: 'McLaren Formula 1 Team',
        country: 'United Kingdom',
        engineSupplier: 'Mercedes',
      },
    });

    assert.equal(response.statusCode, 409);

    const body = response.json<ErrorResponse>();

    assert.equal(body.code, 'RESOURCE_CONFLICT');
    assert.equal(body.message, 'Team already exists');
  });

  it('should create a driver linked to an existing team', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/drivers',
      payload: {
        name: 'Lando Norris',
        number: 4,
        nationality: 'British',
        teamId,
      },
    });

    assert.equal(response.statusCode, 201);

    const body = response.json<DriverResponse>();

    assert.equal(body.name, 'Lando Norris');
    assert.equal(body.number, 4);
    assert.equal(body.nationality, 'British');
    assert.equal(body.teamId, teamId);
    assert.equal(body.active, true);

    driverId = body.id;
  });

  it('should create a race', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/races',
      payload: {
        name: 'Brazilian Grand Prix',
        circuit: 'Interlagos',
        country: 'Brazil',
        season: 2026,
        round: 21,
        date: '2026-11-08T17:00:00.000Z',
      },
    });

    assert.equal(response.statusCode, 201);

    const body = response.json<RaceResponse>();

    assert.equal(body.name, 'Brazilian Grand Prix');
    assert.equal(body.circuit, 'Interlagos');
    assert.equal(body.country, 'Brazil');
    assert.equal(body.season, 2026);
    assert.equal(body.round, 21);
    assert.equal(body.active, true);

    raceId = body.id;
  });

  it('should create a race result and calculate points automatically', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/api/v1/race-results',
      payload: {
        raceId,
        driverId,
        position: 1,
      },
    });

    assert.equal(response.statusCode, 201);

    const body = response.json<RaceResultResponse>();

    assert.equal(body.raceId, raceId);
    assert.equal(body.driverId, driverId);
    assert.equal(body.position, 1);

    // Regra de negócio:
    // posição 1 precisa gerar 25 pontos.
    assert.equal(body.points, 25);
  });

  it('should return driver standings', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/standings/drivers',
    });

    assert.equal(response.statusCode, 200);

    const body = response.json<DriverStandingResponse[]>();

    assert.equal(Array.isArray(body), true);
    assert.equal(body.length, 1);

    const firstStanding = body[0];

    assert.equal(firstStanding.position, 1);
    assert.equal(firstStanding.driverId, driverId);
    assert.equal(firstStanding.driverName, 'Lando Norris');
    assert.equal(firstStanding.teamId, teamId);
    assert.equal(firstStanding.teamName, 'McLaren Formula 1 Team');
    assert.equal(firstStanding.points, 25);
    assert.equal(firstStanding.wins, 1);
    assert.equal(firstStanding.podiums, 1);
    assert.equal(firstStanding.races, 1);
  });

  it('should return team standings', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/v1/standings/teams',
    });

    assert.equal(response.statusCode, 200);

    const body = response.json<TeamStandingResponse[]>();

    assert.equal(Array.isArray(body), true);
    assert.equal(body.length, 1);

    const firstStanding = body[0];

    assert.equal(firstStanding.position, 1);
    assert.equal(firstStanding.teamId, teamId);
    assert.equal(firstStanding.teamName, 'McLaren Formula 1 Team');
    assert.equal(firstStanding.country, 'United Kingdom');
    assert.equal(firstStanding.engineSupplier, 'Mercedes');
    assert.equal(firstStanding.points, 25);
    assert.equal(firstStanding.wins, 1);
    assert.equal(firstStanding.podiums, 1);
    assert.equal(firstStanding.races, 1);
    assert.equal(firstStanding.drivers, 1);
  });
});
