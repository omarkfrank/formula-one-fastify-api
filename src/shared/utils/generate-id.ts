import { randomUUID } from 'node:crypto';

/*
 Aqui está uma função chamada `generateId` que gera um identificador único usando a função 
 `randomUUID` do módulo `crypto` do Node.js. A função retorna uma string que representa o identificador gerado.
*/
export const generateId = (): string => {
  return randomUUID();
};
