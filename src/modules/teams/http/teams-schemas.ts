export const teamResponseSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    country: { type: 'string' },
    engineSupplier: { type: 'string' },
    active: { type: 'boolean' },
    createdAt: { type: 'string', format: 'date-time' },
    updatedAt: { type: 'string', format: 'date-time' },
  },
};

const teamParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },
  },
};

export const createTeamSchema = {
  tags: ['Teams'],
  body: {
    type: 'object',
    required: ['name', 'country', 'engineSupplier'],
    additionalProperties: false,
    properties: {
      name: { type: 'string', minLength: 1 },
      country: { type: 'string', minLength: 1 },
      engineSupplier: { type: 'string', minLength: 1 },
    },
  },
  response: {
    201: teamResponseSchema,
  },
};

export const listTeamsSchema = {
  tags: ['Teams'],
  response: {
    200: {
      type: 'array',
      items: teamResponseSchema,
    },
  },
};

export const getTeamByIdSchema = {
  tags: ['Teams'],
  params: teamParamsSchema,
  response: {
    200: teamResponseSchema,
  },
};

export const updateTeamSchema = {
  tags: ['Teams'],
  params: teamParamsSchema,
  body: {
    type: 'object',
    additionalProperties: false,
    properties: {
      name: { type: 'string', minLength: 1 },
      country: { type: 'string', minLength: 1 },
      engineSupplier: { type: 'string', minLength: 1 },
      active: { type: 'boolean' },
    },
  },
  response: {
    200: teamResponseSchema,
  },
};

export const deleteTeamSchema = {
  tags: ['Teams'],
  params: teamParamsSchema,
  response: {
    204: {
      type: 'null',
    },
  },
};
