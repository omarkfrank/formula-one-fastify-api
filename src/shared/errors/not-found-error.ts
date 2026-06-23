import { AppError } from './app-error.js';

// Classe de erro personalizada para recursos não encontrados
export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, {
      statusCode: 404,
      code: 'RESOURCE_NOT_FOUND',
    });

    this.name = 'NotFoundError';
  }
}
