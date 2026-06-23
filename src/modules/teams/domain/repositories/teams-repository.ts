import type { Team } from '../entities/team.js';

/* Interface do repositório de equipes. 
 Define os métodos que devem ser implementados por qualquer classe que queira atuar como repositório de equipes. 
Isso permite que a aplicação dependa da abstração, não da implementação concreta, 
facilitando a troca de tecnologias de armazenamento no futuro sem afetar os casos de uso.*/

export interface TeamsRepository {
  create(team: Team): Promise<void>;
  findById(id: string): Promise<Team | null>;
  findByName(name: string): Promise<Team | null>;
  list(): Promise<Team[]>;
  update(team: Team): Promise<void>;
  delete(id: string): Promise<void>;
}

/**Esse arquivo é importante porque a aplicação depende da abstração, não da implementação concreta.

Hoje será "in-memory". Amanhã pode ser Prisma, PostgreSQL, MongoDB ou outro banco sem quebrar os use cases. */
