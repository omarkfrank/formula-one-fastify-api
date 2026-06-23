/*Aplicação customizada de erro para fornecer informações adicionais sobre erros que ocorrem na aplicação, 
como statusCode, code e detalhes. */

export type AppErrorOptions = {
  statusCode?: number;
  code?: string;
  details?: unknown;
};

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, options: AppErrorOptions = {}) {
    super(message);

    this.name = 'AppError';
    this.statusCode = options.statusCode ?? 400;
    this.code = options.code ?? 'APP_ERROR';
    this.details = options.details;
  }
}
