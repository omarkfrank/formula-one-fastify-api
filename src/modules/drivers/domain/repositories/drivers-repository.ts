import type { Driver } from '../entities/driver.js';

export interface DriversRepository {
  create(driver: Driver): Promise<void>;
  findById(id: string): Promise<Driver | null>;
  findByNumber(number: number): Promise<Driver | null>;
  findByTeamId(teamId: string): Promise<Driver[]>;
  list(): Promise<Driver[]>;
  update(driver: Driver): Promise<void>;
  delete(id: string): Promise<void>;
}
