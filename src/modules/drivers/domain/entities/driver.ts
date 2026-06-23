import { generateId } from '../../../../shared/utils/generate-id.js';

export type DriverProps = {
  id: string;
  name: string;
  number: number;
  nationality: string;
  teamId: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateDriverProps = {
  name: string;
  number: number;
  nationality: string;
  teamId: string;
};

export type UpdateDriverProfileProps = {
  name?: string;
  nationality?: string;
};

export class Driver {
  private constructor(private readonly props: DriverProps) {}

  // Método de criação usado quando o sistema está criando um novo piloto.
  // Ele centraliza valores internos como id, active, createdAt e updatedAt.
  public static create(input: CreateDriverProps): Driver {
    const now = new Date();

    return new Driver({
      id: generateId(),
      name: input.name,
      number: input.number,
      nationality: input.nationality,
      teamId: input.teamId,
      active: true,
      createdAt: now,
      updatedAt: now,
    });
  }

  // Método usado para restaurar uma entidade que já veio de algum repositório.
  // Hoje usamos memória, mas futuramente pode vir de PostgreSQL, Prisma etc.
  public static restore(props: DriverProps): Driver {
    return new Driver(props);
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get number(): number {
    return this.props.number;
  }

  public get nationality(): string {
    return this.props.nationality;
  }

  public get teamId(): string {
    return this.props.teamId;
  }

  public get active(): boolean {
    return this.props.active;
  }

  // Atualiza somente dados cadastrais do piloto.
  // Troca de equipe e troca de número ficam em métodos separados por clareza.
  public updateProfile(input: UpdateDriverProfileProps): void {
    if (input.name !== undefined) {
      this.props.name = input.name;
    }

    if (input.nationality !== undefined) {
      this.props.nationality = input.nationality;
    }

    this.touch();
  }

  // Regra explícita para mudança de equipe.
  // Deixar isso separado facilita futuras validações de contrato, temporada etc.
  public changeTeam(teamId: string): void {
    this.props.teamId = teamId;
    this.touch();
  }

  // Regra explícita para alteração do número do piloto.
  // A validação de número duplicado fica no caso de uso, pois depende do repositório.
  public changeNumber(number: number): void {
    this.props.number = number;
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

  // Retorna uma representação simples da entidade para resposta HTTP.
  // Isso evita expor diretamente a referência interna de props.
  public toJSON(): DriverProps {
    return {
      ...this.props,
    };
  }

  // Atualiza a data de modificação sempre que a entidade sofre alteração.
  private touch(): void {
    this.props.updatedAt = new Date();
  }
}
