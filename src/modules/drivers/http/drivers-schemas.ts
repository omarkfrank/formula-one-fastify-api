// Schemas HTTP usados pelo Fastify para validar entrada e serializar resposta.
// Essa camada protege a API contra payloads inválidos antes de chegar aos use cases.

export const driverResponseSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    number: { type: 'integer' },
    nationality: { type: 'string' },
    teamId: { type: 'string' },
    active: { type: 'boolean' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
  },
};

const driverParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },
  },
};

export const createDriverSchema = {
  tags: ['Drivers'],
  body: {
    type: 'object',
    required: ['name', 'number', 'nationality', 'teamId'],
    additionalProperties: false,
    properties: {
      name: { type: 'string', minLength: 1 },
      number: { type: 'integer', minimum: 1, maximum: 99 },
      nationality: { type: 'string', minLength: 1 },
      teamId: { type: 'string', minLength: 1 },
    },
  },
  response: {
    201: driverResponseSchema,
  },
};

export const listDriversSchema = {
  tags: ['Drivers'],
  response: {
    200: {
      type: 'array',
      items: driverResponseSchema,
    },
  },
};

export const getDriverByIdSchema = {
  tags: ['Drivers'],
  params: driverParamsSchema,
  response: {
    200: driverResponseSchema,
  },
};

export const updateDriverSchema = {
  tags: ['Drivers'],
  params: driverParamsSchema,
  body: {
    type: 'object',
    additionalProperties: false,
    properties: {
      name: { type: 'string', minLength: 1 },
      number: { type: 'integer', minimum: 1, maximum: 99 },
      nationality: { type: 'string', minLength: 1 },
      teamId: { type: 'string', minLength: 1 },
      active: { type: 'boolean' },
    },
  },
  response: {
    200: driverResponseSchema,
  },
};

export const deleteDriverSchema = {
  tags: ['Drivers'],
  params: driverParamsSchema,
  response: {
    204: {
      type: 'null',
    },
  },
};
