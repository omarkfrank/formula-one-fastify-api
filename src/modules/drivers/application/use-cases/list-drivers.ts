import type { DriverProps } from '../../domain/entities/driver.js';
import type { DriversRepository } from '../../domain/repositories/drivers-repository.js';

export class ListDriversUseCase {
  constructor(private readonly driversRepository: DriversRepository) {}

  public async execute(): Promise<DriverProps[]> {
    const drivers = await this.driversRepository.list();

    // A camada de aplicação transforma entidades em objetos simples.
    // Isso mantém o HTTP desacoplado da entidade de domínio.
    return drivers.map((driver) => driver.toJSON());
  }
}
