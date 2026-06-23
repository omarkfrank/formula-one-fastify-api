// Schemas HTTP usados pelo Fastify.
// Eles validam entrada e documentam o contrato da API para futura integração Swagger.

export const raceResponseSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    circuit: { type: 'string' },
    country: { type: 'string' },
    season: { type: 'integer' },
    round: { type: 'integer' },
    date: { type: 'string', format: 'date-time' },
    active: { type: 'boolean' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
  },
};

const raceParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },
  },
};

export const createRaceSchema = {
  tags: ['Races'],
  body: {
    type: 'object',
    required: ['name', 'circuit', 'country', 'season', 'round', 'date'],
    additionalProperties: false,
    properties: {
      name: { type: 'string', minLength: 1 },
      circuit: { type: 'string', minLength: 1 },
      country: { type: 'string', minLength: 1 },
      season: { type: 'integer', minimum: 1950 },
      round: { type: 'integer', minimum: 1 },
      date: { type: 'string', format: 'date-time' },
    },
  },
  response: {
    201: raceResponseSchema,
  },
};

export const listRacesSchema = {
  tags: ['Races'],
  response: {
    200: {
      type: 'array',
      items: raceResponseSchema,
    },
  },
};

export const getRaceByIdSchema = {
  tags: ['Races'],
  params: raceParamsSchema,
  response: {
    200: raceResponseSchema,
  },
};

export const updateRaceSchema = {
  tags: ['Races'],
  params: raceParamsSchema,
  body: {
    type: 'object',
    additionalProperties: false,
    properties: {
      name: { type: 'string', minLength: 1 },
      circuit: { type: 'string', minLength: 1 },
      country: { type: 'string', minLength: 1 },
      season: { type: 'integer', minimum: 1950 },
      round: { type: 'integer', minimum: 1 },
      date: { type: 'string', format: 'date-time' },
      active: { type: 'boolean' },
    },
  },
  response: {
    200: raceResponseSchema,
  },
};

export const deleteRaceSchema = {
  tags: ['Races'],
  params: raceParamsSchema,
  response: {
    204: {
      type: 'null',
    },
  },
};
