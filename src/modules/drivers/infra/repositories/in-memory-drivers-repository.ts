import type { Driver } from '../../domain/entities/driver.js';
import type { DriversRepository } from '../../domain/repositories/drivers-repository.js';

export class InMemoryDriversRepository implements DriversRepository {
  // Armazena os pilotos em memória durante a execução da aplicação.
  // Ao reiniciar o servidor, esses dados serão perdidos.
  private readonly drivers: Driver[] = [];

  public async create(driver: Driver): Promise<void> {
    this.drivers.push(driver);
  }

  public async findById(id: string): Promise<Driver | null> {
    const driver = this.drivers.find((item) => item.id === id);

    return driver ?? null;
  }

  public async findByNumber(number: number): Promise<Driver | null> {
    const driver = this.drivers.find((item) => item.number === number);

    return driver ?? null;
  }

  public async findByTeamId(teamId: string): Promise<Driver[]> {
    return this.drivers.filter((item) => item.teamId === teamId);
  }

  public async list(): Promise<Driver[]> {
    return this.drivers;
  }

  public async update(driver: Driver): Promise<void> {
    const driverIndex = this.drivers.findIndex((item) => item.id === driver.id);

    if (driverIndex >= 0) {
      this.drivers[driverIndex] = driver;
    }
  }

  public async delete(id: string): Promise<void> {
    const driverIndex = this.drivers.findIndex((item) => item.id === id);

    if (driverIndex >= 0) {
      this.drivers.splice(driverIndex, 1);
    }
  }
}
