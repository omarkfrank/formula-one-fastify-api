// Schemas HTTP do módulo Race Results.
// Eles validam entrada e padronizam a saída da API.

export const raceResultResponseSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    raceId: { type: 'string' },
    driverId: { type: 'string' },
    position: { type: 'integer' },
    points: { type: 'integer' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
  },
};

const raceResultParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },
  },
};

const raceParamsSchema = {
  type: 'object',
  required: ['raceId'],
  properties: {
    raceId: { type: 'string' },
  },
};

export const createRaceResultSchema = {
  tags: ['Race Results'],
  body: {
    type: 'object',
    required: ['raceId', 'driverId', 'position'],
    additionalProperties: false,
    properties: {
      raceId: { type: 'string', minLength: 1 },
      driverId: { type: 'string', minLength: 1 },
      position: { type: 'integer', minimum: 1 },
    },
  },
  response: {
    201: raceResultResponseSchema,
  },
};

export const listRaceResultsByRaceSchema = {
  tags: ['Race Results'],
  params: raceParamsSchema,
  response: {
    200: {
      type: 'array',
      items: raceResultResponseSchema,
    },
  },
};

export const deleteRaceResultSchema = {
  tags: ['Race Results'],
  params: raceResultParamsSchema,
  response: {
    204: {
      type: 'null',
    },
  },
};
