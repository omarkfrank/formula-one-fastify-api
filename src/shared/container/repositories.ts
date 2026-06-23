import { InMemoryDriversRepository } from '../../modules/drivers/infra/repositories/in-memory-drivers-repository.js';
import { InMemoryRaceResultsRepository } from '../../modules/race-results/infra/repositories/in-memory-race-results-repository.js';
import { InMemoryRacesRepository } from '../../modules/races/infra/repositories/in-memory-races-repository.js';
import { InMemoryTeamsRepository } from '../../modules/teams/infra/repositories/in-memory-teams-repository.js';

// Container simples de dependências.
// Ele centraliza as instâncias compartilhadas da aplicação.
//
// Como todos os módulos usam as mesmas instâncias,
// conseguimos validar relacionamentos entre entidades.
// Exemplo: RaceResult consegue consultar Drivers e Races já criados.
const teamsRepository = new InMemoryTeamsRepository();
const driversRepository = new InMemoryDriversRepository();
const racesRepository = new InMemoryRacesRepository();
const raceResultsRepository = new InMemoryRaceResultsRepository();

export const repositories = {
  teamsRepository,
  driversRepository,
  racesRepository,
  raceResultsRepository,
};
