// Schemas HTTP do módulo Standings.
// Como standings é uma consulta calculada, validamos apenas o formato da resposta.

const driverStandingResponseSchema = {
  type: 'object',
  properties: {
    position: { type: 'integer' },
    driverId: { type: 'string' },
    driverName: { type: 'string' },
    nationality: { type: 'string' },
    teamId: { type: 'string' },
    teamName: { type: 'string' },
    points: { type: 'integer' },
    wins: { type: 'integer' },
    podiums: { type: 'integer' },
    races: { type: 'integer' },
  },
};

const teamStandingResponseSchema = {
  type: 'object',
  properties: {
    position: { type: 'integer' },
    teamId: { type: 'string' },
    teamName: { type: 'string' },
    country: { type: 'string' },
    engineSupplier: { type: 'string' },
    points: { type: 'integer' },
    wins: { type: 'integer' },
    podiums: { type: 'integer' },
    races: { type: 'integer' },
    drivers: { type: 'integer' },
  },
};

export const getDriverStandingsSchema = {
  tags: ['Standings'],
  summary: 'Get driver standings',
  description:
    'Returns the driver championship standings calculated from registered race results.',
  response: {
    200: {
      type: 'array',
      items: driverStandingResponseSchema,
    },
  },
};

export const getTeamStandingsSchema = {
  tags: ['Standings'],
  summary: 'Get team standings',
  description:
    'Returns the team championship standings by summing points from all drivers of each team.',
  response: {
    200: {
      type: 'array',
      items: teamStandingResponseSchema,
    },
  },
};
