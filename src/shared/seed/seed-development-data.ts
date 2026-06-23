import { CreateDriverUseCase } from '../../modules/drivers/application/use-cases/create-driver.js';
import { CreateRaceResultUseCase } from '../../modules/race-results/application/use-cases/create-race-result.js';
import { CreateRaceUseCase } from '../../modules/races/application/use-cases/create-race.js';
import { CreateTeamUseCase } from '../../modules/teams/application/use-cases/create-team.js';
import { repositories } from '../container/repositories.js';

let hasSeeded = false;

// Popula a aplicação com dados iniciais para desenvolvimento.
//
// Importante:
// - Esse seed usa os próprios use cases da aplicação.
// - Assim, as mesmas regras de negócio usadas pela API também são respeitadas aqui.
// - Como os repositórios ainda são in-memory, os dados existem apenas durante a execução.
export const seedDevelopmentData = async (): Promise<void> => {
  // Evita executar o seed duas vezes no mesmo processo.
  // Isso protege contra duplicidades caso a função seja chamada novamente.
  if (hasSeeded) {
    return;
  }

  const createTeamUseCase = new CreateTeamUseCase(repositories.teamsRepository);

  const createDriverUseCase = new CreateDriverUseCase(
    repositories.driversRepository,
    repositories.teamsRepository,
  );

  const createRaceUseCase = new CreateRaceUseCase(repositories.racesRepository);

  const createRaceResultUseCase = new CreateRaceResultUseCase(
    repositories.raceResultsRepository,
    repositories.racesRepository,
    repositories.driversRepository,
  );

  // =========================================================
  // Teams
  // =========================================================

  const mclaren = await createTeamUseCase.execute({
    name: 'McLaren Formula 1 Team',
    country: 'United Kingdom',
    engineSupplier: 'Mercedes',
  });

  const ferrari = await createTeamUseCase.execute({
    name: 'Scuderia Ferrari',
    country: 'Italy',
    engineSupplier: 'Ferrari',
  });

  const redBull = await createTeamUseCase.execute({
    name: 'Oracle Red Bull Racing',
    country: 'Austria',
    engineSupplier: 'Honda RBPT',
  });

  // =========================================================
  // Drivers
  // =========================================================

  const lando = await createDriverUseCase.execute({
    name: 'Lando Norris',
    number: 4,
    nationality: 'British',
    teamId: mclaren.id,
  });

  const oscar = await createDriverUseCase.execute({
    name: 'Oscar Piastri',
    number: 81,
    nationality: 'Australian',
    teamId: mclaren.id,
  });

  const charles = await createDriverUseCase.execute({
    name: 'Charles Leclerc',
    number: 16,
    nationality: 'Monegasque',
    teamId: ferrari.id,
  });

  const lewis = await createDriverUseCase.execute({
    name: 'Lewis Hamilton',
    number: 44,
    nationality: 'British',
    teamId: ferrari.id,
  });

  const max = await createDriverUseCase.execute({
    name: 'Max Verstappen',
    number: 1,
    nationality: 'Dutch',
    teamId: redBull.id,
  });

  // =========================================================
  // Races
  // =========================================================

  const brazilianGrandPrix = await createRaceUseCase.execute({
    name: 'Brazilian Grand Prix',
    circuit: 'Interlagos',
    country: 'Brazil',
    season: 2026,
    round: 21,
    date: '2026-11-08T17:00:00.000Z',
  });

  const monacoGrandPrix = await createRaceUseCase.execute({
    name: 'Monaco Grand Prix',
    circuit: 'Circuit de Monaco',
    country: 'Monaco',
    season: 2026,
    round: 8,
    date: '2026-05-24T13:00:00.000Z',
  });

  // =========================================================
  // Race Results - Brazilian Grand Prix
  // =========================================================

  await createRaceResultUseCase.execute({
    raceId: brazilianGrandPrix.id,
    driverId: lando.id,
    position: 1,
  });

  await createRaceResultUseCase.execute({
    raceId: brazilianGrandPrix.id,
    driverId: oscar.id,
    position: 2,
  });

  await createRaceResultUseCase.execute({
    raceId: brazilianGrandPrix.id,
    driverId: max.id,
    position: 3,
  });

  await createRaceResultUseCase.execute({
    raceId: brazilianGrandPrix.id,
    driverId: charles.id,
    position: 4,
  });

  await createRaceResultUseCase.execute({
    raceId: brazilianGrandPrix.id,
    driverId: lewis.id,
    position: 5,
  });

  // =========================================================
  // Race Results - Monaco Grand Prix
  // =========================================================

  await createRaceResultUseCase.execute({
    raceId: monacoGrandPrix.id,
    driverId: charles.id,
    position: 1,
  });

  await createRaceResultUseCase.execute({
    raceId: monacoGrandPrix.id,
    driverId: max.id,
    position: 2,
  });

  await createRaceResultUseCase.execute({
    raceId: monacoGrandPrix.id,
    driverId: lando.id,
    position: 3,
  });

  await createRaceResultUseCase.execute({
    raceId: monacoGrandPrix.id,
    driverId: oscar.id,
    position: 4,
  });

  await createRaceResultUseCase.execute({
    raceId: monacoGrandPrix.id,
    driverId: lewis.id,
    position: 5,
  });

  hasSeeded = true;

  console.info('[seed] Development data loaded successfully.');
};
