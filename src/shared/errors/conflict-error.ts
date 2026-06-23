import { AppError } from './app-error.js';

// Classe de erro para conflitos, como quando um recurso já existe

export class ConflictError extends AppError {
  constructor(message = 'Resource already exists') {
    super(message, {
      statusCode: 409,
      code: 'RESOURCE_CONFLICT',
    });

    this.name = 'ConflictError';
  }
}
