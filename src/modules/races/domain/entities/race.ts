import { generateId } from '../../../../shared/utils/generate-id.js';

export type RaceProps = {
  id: string;
  name: string;
  circuit: string;
  country: string;
  season: number;
  round: number;
  date: Date;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateRaceProps = {
  name: string;
  circuit: string;
  country: string;
  season: number;
  round: number;
  date: Date;
};

export type UpdateRaceProps = {
  name?: string;
  circuit?: string;
  country?: string;
  season?: number;
  round?: number;
  date?: Date;
};

export class Race {
  private constructor(private readonly props: RaceProps) {}

  // Método usado para criar uma nova corrida dentro do sistema.
  // A entidade assume responsabilidades internas como id, status e timestamps.
  public static create(input: CreateRaceProps): Race {
    const now = new Date();

    return new Race({
      id: generateId(),
      name: input.name,
      circuit: input.circuit,
      country: input.country,
      season: input.season,
      round: input.round,
      date: input.date,
      active: true,
      createdAt: now,
      updatedAt: now,
    });
  }

  // Método usado para reconstruir uma entidade já existente.
  // Será útil quando trocarmos o repositório in-memory por banco de dados real.
  public static restore(props: RaceProps): Race {
    return new Race(props);
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get circuit(): string {
    return this.props.circuit;
  }

  public get country(): string {
    return this.props.country;
  }

  public get season(): number {
    return this.props.season;
  }

  public get round(): number {
    return this.props.round;
  }

  public get date(): Date {
    return this.props.date;
  }

  public get active(): boolean {
    return this.props.active;
  }

  // Atualiza os dados principais de uma corrida.
  // As validações de duplicidade ficam no use case porque dependem do repositório.
  public update(input: UpdateRaceProps): void {
    if (input.name !== undefined) {
      this.props.name = input.name;
    }

    if (input.circuit !== undefined) {
      this.props.circuit = input.circuit;
    }

    if (input.country !== undefined) {
      this.props.country = input.country;
    }

    if (input.season !== undefined) {
      this.props.season = input.season;
    }

    if (input.round !== undefined) {
      this.props.round = input.round;
    }

    if (input.date !== undefined) {
      this.props.date = input.date;
    }

    this.touch();
  }

  public activate(): void {
    this.props.active = true;
    this.touch();
  }

  public deactivate(): void {
    this.props.active = false;
    this.touch();
  }

  // Retorna uma cópia simples dos dados da entidade.
  // Isso evita que outras camadas manipulem diretamente o estado interno.
  public toJSON(): RaceProps {
    return {
      ...this.props,
    };
  }

  // Centraliza a atualização de updatedAt sempre que a entidade muda.
  private touch(): void {
    this.props.updatedAt = new Date();
  }
}
