import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';

import { AppError } from '../errors/app-error.js';

/* Este error handler se encarrega de trabalhar com os erros lançados pela aplicação, sejam eles do tipo AppError ou erros genéricos. 
/Ele formata a resposta de erro de acordo com o tipo de erro e garante que informações relevantes sejam incluídas na resposta, 
como o código de status, mensagem, caminho da requisição e timestamp. Além disso, ele loga os erros genéricos para facilitar a depuração.*/
type ErrorResponse = {
  statusCode: number;
  code: string;
  message: string;
  path: string;
  timestamp: string;
  details?: unknown;
};

export const errorHandler = (
  error: FastifyError | AppError,
  request: FastifyRequest,
  reply: FastifyReply,
): void => {
  if (error instanceof AppError) {
    const response: ErrorResponse = {
      statusCode: error.statusCode,
      code: error.code,
      message: error.message,
      path: request.url,
      timestamp: new Date().toISOString(),
    };

    if (error.details !== undefined) {
      response.details = error.details;
    }

    void reply.status(error.statusCode).send(response);
    return;
  }

  request.log.error(error);

  void reply.status(500).send({
    statusCode: 500,
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Internal server error',
    path: request.url,
    timestamp: new Date().toISOString(),
  });
};
