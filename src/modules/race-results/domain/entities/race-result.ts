import { generateId } from '../../../../shared/utils/generate-id.js';

export type RaceResultProps = {
  id: string;
  raceId: string;
  driverId: string;
  position: number;
  points: number;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateRaceResultProps = {
  raceId: string;
  driverId: string;
  position: number;
};

export class RaceResult {
  private constructor(private readonly props: RaceResultProps) {}

  // Método de criação de um novo resultado de corrida.
  // A entidade calcula internamente os pontos com base na posição final.
  public static create(input: CreateRaceResultProps): RaceResult {
    const now = new Date();

    return new RaceResult({
      id: generateId(),
      raceId: input.raceId,
      driverId: input.driverId,
      position: input.position,
      points: RaceResult.calculatePoints(input.position),
      createdAt: now,
      updatedAt: now,
    });
  }

  // Método usado para reconstruir a entidade a partir de dados já existentes.
  // Será útil futuramente quando os dados vierem de um banco real.
  public static restore(props: RaceResultProps): RaceResult {
    return new RaceResult(props);
  }

  public get id(): string {
    return this.props.id;
  }

  public get raceId(): string {
    return this.props.raceId;
  }

  public get driverId(): string {
    return this.props.driverId;
  }

  public get position(): number {
    return this.props.position;
  }

  public get points(): number {
    return this.props.points;
  }

  // Regra de pontuação centralizada no domínio.
  // Assim, qualquer parte do sistema usa a mesma regra.
  public static calculatePoints(position: number): number {
    const pointsByPosition: Record<number, number> = {
      1: 25,
      2: 18,
      3: 15,
      4: 12,
      5: 10,
      6: 8,
      7: 6,
      8: 4,
      9: 2,
      10: 1,
    };

    return pointsByPosition[position] ?? 0;
  }

  // Retorna uma cópia simples dos dados da entidade.
  // Isso evita expor diretamente o estado interno para outras camadas.
  public toJSON(): RaceResultProps {
    return {
      ...this.props,
    };
  }
}
