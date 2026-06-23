import { generateId } from '../../../../shared/utils/generate-id.js';

/* Este arquivo define a entidade "Team" (Equipe) no domínio de equipes. 
 Ele inclui as propriedades e métodos relacionados a uma equipe, como criação, restauração, atualização, 
 ativação/desativação e conversão para JSON. A função "generateId" é usada para gerar um identificador único para cada equipe criada.*/

export type TeamProps = {
  id: string;
  name: string;
  country: string;
  engineSupplier: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateTeamProps = {
  name: string;
  country: string;
  engineSupplier: string;
};

export type UpdateTeamProps = {
  name?: string;
  country?: string;
  engineSupplier?: string;
};

export class Team {
  private constructor(private readonly props: TeamProps) {}

  public static create(input: CreateTeamProps): Team {
    const now = new Date();

    return new Team({
      id: generateId(),
      name: input.name,
      country: input.country,
      engineSupplier: input.engineSupplier,
      active: true,
      createdAt: now,
      updatedAt: now,
    });
  }

  public static restore(props: TeamProps): Team {
    return new Team(props);
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get country(): string {
    return this.props.country;
  }

  public get engineSupplier(): string {
    return this.props.engineSupplier;
  }

  public get active(): boolean {
    return this.props.active;
  }

  public update(input: UpdateTeamProps): void {
    if (input.name !== undefined) {
      this.props.name = input.name;
    }

    if (input.country !== undefined) {
      this.props.country = input.country;
    }

    if (input.engineSupplier !== undefined) {
      this.props.engineSupplier = input.engineSupplier;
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

  public toJSON(): TeamProps {
    return {
      ...this.props,
    };
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }
}
