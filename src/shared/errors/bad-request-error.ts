import { AppError } from './app-error.js';

//Classe de erro personalizada para requisições inválidas (Bad Request)

export class BadRequestError extends AppError {
  constructor(message = 'Invalid request') {
    super(message, {
      statusCode: 400,
      code: 'BAD_REQUEST',
    });

    this.name = 'BadRequestError';
  }
}
