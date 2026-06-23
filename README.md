# 🏎️ Formula One Fastify API

![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-5.x-000000?style=for-the-badge&logo=fastify&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-OpenAPI-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![Postman](https://img.shields.io/badge/Postman-Collection-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-Integration-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

API RESTful de Fórmula 1 desenvolvida com **Node.js**, **Fastify** e **TypeScript**, estruturada com foco em **arquitetura limpa**, **Clean Code**, **separação de responsabilidades**, **regras de negócio**, **testes automatizados**, **Swagger/OpenAPI**, **Postman** e organização profissional para portfólio.

O projeto simula uma API leve, rápida e escalável para aplicações web e mobile, permitindo gerenciar equipes, pilotos, corridas, resultados e classificações de pilotos e construtores.

---

## 📌 Sobre o Projeto

Este projeto foi desenvolvido como uma API profissional baseada no universo da Fórmula 1, indo além de um CRUD básico.

A proposta é demonstrar domínio em:

- Desenvolvimento de APIs RESTful com Fastify.
- Organização por módulos de negócio.
- Arquitetura em camadas.
- Entidades com comportamento.
- Use cases isolados.
- Repositórios baseados em contratos.
- Regras de negócio reais.
- Documentação interativa com Swagger.
- Testes automatizados de integração.
- Seed de desenvolvimento.
- Collection Postman versionada.

---

## 🎯 Objetivo

Criar uma API minimalista, performática e bem estruturada para aplicações web e móveis, com foco em:

- Baixo acoplamento.
- Alta manutenibilidade.
- Evolução futura para banco de dados real.
- Facilidade para testes manuais e automatizados.
- Apresentação técnica forte para portfólio e recrutadores.

---

## 🚀 Principais Recursos

### 🏁 Teams

- Criar equipes.
- Listar equipes.
- Buscar equipe por ID.
- Atualizar equipe.
- Remover equipe.
- Impedir equipes duplicadas pelo nome.

### 🧑‍🚀 Drivers

- Criar pilotos.
- Listar pilotos.
- Buscar piloto por ID.
- Atualizar piloto.
- Remover piloto.
- Vincular piloto a uma equipe.
- Validar equipe existente e ativa.
- Impedir número duplicado de piloto.

### 🏎️ Races

- Criar corridas.
- Listar corridas.
- Buscar corrida por ID.
- Atualizar corrida.
- Remover corrida.
- Impedir duplicidade por temporada e rodada.

### 🏆 Race Results

- Registrar resultado de corrida.
- Listar resultados por corrida.
- Remover resultado.
- Validar corrida existente.
- Validar piloto existente.
- Impedir dois resultados para o mesmo piloto na mesma corrida.
- Impedir posição duplicada na mesma corrida.
- Calcular pontos automaticamente.

### 📊 Standings

- Classificação dos pilotos.
- Classificação das equipes.
- Soma automática de pontos.
- Critérios de desempate.
- Ranking calculado a partir dos resultados registrados.

---

## 🧠 Regras de Negócio

| Regra                      | Descrição                                                      |
| -------------------------- | -------------------------------------------------------------- |
| Equipe única               | Não permite cadastrar duas equipes com o mesmo nome            |
| Piloto com equipe válida   | Um piloto só pode ser criado se a equipe existir               |
| Equipe ativa               | Pilotos não podem ser vinculados a equipes inativas            |
| Número único               | Dois pilotos não podem usar o mesmo número                     |
| Corrida única              | Não permite duas corridas com a mesma temporada e rodada       |
| Resultado único por piloto | Um piloto não pode ter dois resultados na mesma corrida        |
| Posição única              | Dois pilotos não podem ocupar a mesma posição na mesma corrida |
| Pontuação automática       | A pontuação é calculada com base na posição final              |
| Ranking de pilotos         | Soma pontos, vitórias, pódios e corridas disputadas            |
| Ranking de equipes         | Soma os pontos dos pilotos vinculados à equipe                 |

---

## 🧮 Sistema de Pontuação

A API utiliza uma regra simplificada de pontuação inspirada na Fórmula 1.

|       Posição | Pontos |
| ------------: | -----: |
|            1º |     25 |
|            2º |     18 |
|            3º |     15 |
|            4º |     12 |
|            5º |     10 |
|            6º |      8 |
|            7º |      6 |
|            8º |      4 |
|            9º |      2 |
|           10º |      1 |
| 11º ou abaixo |      0 |

---

## 🧱 Arquitetura

O projeto segue uma organização inspirada em **Clean Architecture**, separando responsabilidades entre as camadas de HTTP, aplicação, domínio e infraestrutura.

```txt
HTTP Layer
Routes, Controllers, Schemas
        ↓
Application Layer
Use Cases, Application Rules, DTOs
        ↓
Domain Layer
Entities, Business Rules, Repository Contracts
        ↑
Infrastructure Layer
Repository Implementations, In-memory Storage
```

A camada de domínio não depende de Fastify, banco de dados ou detalhes externos. Isso torna a aplicação mais testável, modular e preparada para evolução.

---

## 🗂️ Estrutura de Pastas

```txt
formula-one-fastify-api/
├── docs/
│   └── postman/
│       ├── formula-one-fastify-api.postman_collection.json
│       └── formula-one-local.postman_environment.json
│
├── requests/
│   └── api.http
│
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── server.seed.ts
│   │
│   ├── modules/
│   │   ├── teams/
│   │   │   ├── application/
│   │   │   ├── domain/
│   │   │   ├── http/
│   │   │   └── infra/
│   │   │
│   │   ├── drivers/
│   │   │   ├── application/
│   │   │   ├── domain/
│   │   │   ├── http/
│   │   │   └── infra/
│   │   │
│   │   ├── races/
│   │   │   ├── application/
│   │   │   ├── domain/
│   │   │   ├── http/
│   │   │   └── infra/
│   │   │
│   │   ├── race-results/
│   │   │   ├── application/
│   │   │   ├── domain/
│   │   │   ├── http/
│   │   │   └── infra/
│   │   │
│   │   └── standings/
│   │       ├── application/
│   │       └── http/
│   │
│   └── shared/
│       ├── container/
│       ├── errors/
│       ├── http/
│       ├── seed/
│       └── utils/
│
├── tests/
│   └── integration/
│       └── api.integration.test.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🧩 Módulos da Aplicação

### Teams

Responsável pelo gerenciamento das equipes.

Principais arquivos:

```txt
src/modules/teams/
├── application/use-cases/
├── domain/entities/
├── domain/repositories/
├── http/
└── infra/repositories/
```

### Drivers

Responsável pelo gerenciamento dos pilotos e vínculo com equipes.

### Races

Responsável pelo cadastro das corridas e controle de temporada/rodada.

### Race Results

Responsável pelo registro dos resultados e cálculo automático de pontos.

### Standings

Responsável pelas consultas analíticas de classificação de pilotos e equipes.

---

## 📐 Diagrama de Arquitetura

```mermaid
flowchart TD
    Client[Client / Web / Mobile / Postman / Swagger] --> HTTP[HTTP Layer]

    HTTP --> Routes[Routes]
    Routes --> Controllers[Controllers]
    Controllers --> UseCases[Application Use Cases]

    UseCases --> Entities[Domain Entities]
    UseCases --> Contracts[Repository Contracts]

    Contracts --> Infra[Infrastructure Layer]
    Infra --> Repositories[In-memory Repositories]
    Repositories --> Memory[(Application Memory)]

    subgraph Business Modules
        Teams[Teams Module]
        Drivers[Drivers Module]
        Races[Races Module]
        RaceResults[Race Results Module]
        Standings[Standings Module]
    end

    UseCases --> Teams
    UseCases --> Drivers
    UseCases --> Races
    UseCases --> RaceResults
    UseCases --> Standings
```

---

## 🧬 Diagrama UML do Domínio

```mermaid
classDiagram
    direction LR

    class Team {
        +string id
        +string name
        +string country
        +string engineSupplier
        +boolean active
        +Date createdAt
        +Date updatedAt
        +update()
        +activate()
        +deactivate()
        +toJSON()
    }

    class Driver {
        +string id
        +string name
        +number number
        +string nationality
        +string teamId
        +boolean active
        +Date createdAt
        +Date updatedAt
        +updateProfile()
        +changeTeam()
        +changeNumber()
        +activate()
        +deactivate()
        +toJSON()
    }

    class Race {
        +string id
        +string name
        +string circuit
        +string country
        +number season
        +number round
        +Date date
        +boolean active
        +Date createdAt
        +Date updatedAt
        +update()
        +activate()
        +deactivate()
        +toJSON()
    }

    class RaceResult {
        +string id
        +string raceId
        +string driverId
        +number position
        +number points
        +Date createdAt
        +Date updatedAt
        +calculatePoints()
        +toJSON()
    }

    class DriverStanding {
        +number position
        +string driverId
        +string driverName
        +string nationality
        +string teamId
        +string teamName
        +number points
        +number wins
        +number podiums
        +number races
    }

    class TeamStanding {
        +number position
        +string teamId
        +string teamName
        +string country
        +string engineSupplier
        +number points
        +number wins
        +number podiums
        +number races
        +number drivers
    }

    Team "1" --> "0..*" Driver : has
    Race "1" --> "0..*" RaceResult : contains
    Driver "1" --> "0..*" RaceResult : achieves
    RaceResult --> DriverStanding : calculates
    RaceResult --> TeamStanding : calculates
```

---

## 🧠 Fluxo Principal da API

```mermaid
sequenceDiagram
    participant Client
    participant Route
    participant Controller
    participant UseCase
    participant Repository
    participant Domain

    Client->>Route: HTTP Request
    Route->>Controller: Forward request
    Controller->>UseCase: Execute application flow
    UseCase->>Repository: Load or persist data
    Repository-->>UseCase: Return entity
    UseCase->>Domain: Apply business rules
    Domain-->>UseCase: Return valid data
    UseCase-->>Controller: Return result
    Controller-->>Client: HTTP Response
```

---

## 🔌 Endpoints

### Health

| Método | Rota             | Descrição                     |
| ------ | ---------------- | ----------------------------- |
| GET    | `/api/v1/health` | Verifica se a API está online |

### Teams

| Método | Rota                | Descrição           |
| ------ | ------------------- | ------------------- |
| POST   | `/api/v1/teams`     | Cria uma equipe     |
| GET    | `/api/v1/teams`     | Lista equipes       |
| GET    | `/api/v1/teams/:id` | Busca equipe por ID |
| PUT    | `/api/v1/teams/:id` | Atualiza equipe     |
| DELETE | `/api/v1/teams/:id` | Remove equipe       |

### Drivers

| Método | Rota                  | Descrição           |
| ------ | --------------------- | ------------------- |
| POST   | `/api/v1/drivers`     | Cria um piloto      |
| GET    | `/api/v1/drivers`     | Lista pilotos       |
| GET    | `/api/v1/drivers/:id` | Busca piloto por ID |
| PUT    | `/api/v1/drivers/:id` | Atualiza piloto     |
| DELETE | `/api/v1/drivers/:id` | Remove piloto       |

### Races

| Método | Rota                | Descrição            |
| ------ | ------------------- | -------------------- |
| POST   | `/api/v1/races`     | Cria uma corrida     |
| GET    | `/api/v1/races`     | Lista corridas       |
| GET    | `/api/v1/races/:id` | Busca corrida por ID |
| PUT    | `/api/v1/races/:id` | Atualiza corrida     |
| DELETE | `/api/v1/races/:id` | Remove corrida       |

### Race Results

| Método | Rota                            | Descrição                       |
| ------ | ------------------------------- | ------------------------------- |
| POST   | `/api/v1/race-results`          | Registra resultado de corrida   |
| GET    | `/api/v1/races/:raceId/results` | Lista resultados de uma corrida |
| DELETE | `/api/v1/race-results/:id`      | Remove resultado                |

### Standings

| Método | Rota                        | Descrição                         |
| ------ | --------------------------- | --------------------------------- |
| GET    | `/api/v1/standings/drivers` | Retorna classificação dos pilotos |
| GET    | `/api/v1/standings/teams`   | Retorna classificação das equipes |

### Documentation

| Método | Rota         | Descrição                 |
| ------ | ------------ | ------------------------- |
| GET    | `/docs`      | Interface Swagger         |
| GET    | `/docs/json` | Documento OpenAPI em JSON |
| GET    | `/docs/yaml` | Documento OpenAPI em YAML |

---

## 📥 Exemplos de Requisições

### Criar equipe

```http
POST http://localhost:3333/api/v1/teams
Content-Type: application/json
```

```json
{
  "name": "McLaren Formula 1 Team",
  "country": "United Kingdom",
  "engineSupplier": "Mercedes"
}
```

### Criar piloto

```http
POST http://localhost:3333/api/v1/drivers
Content-Type: application/json
```

```json
{
  "name": "Lando Norris",
  "number": 4,
  "nationality": "British",
  "teamId": "team-id"
}
```

### Criar corrida

```http
POST http://localhost:3333/api/v1/races
Content-Type: application/json
```

```json
{
  "name": "Brazilian Grand Prix",
  "circuit": "Interlagos",
  "country": "Brazil",
  "season": 2026,
  "round": 21,
  "date": "2026-11-08T17:00:00.000Z"
}
```

### Registrar resultado

```http
POST http://localhost:3333/api/v1/race-results
Content-Type: application/json
```

```json
{
  "raceId": "race-id",
  "driverId": "driver-id",
  "position": 1
}
```

---

## 📤 Exemplos de Respostas

### Driver Standings

```json
[
  {
    "position": 1,
    "driverId": "driver-id",
    "driverName": "Lando Norris",
    "nationality": "British",
    "teamId": "team-id",
    "teamName": "McLaren Formula 1 Team",
    "points": 40,
    "wins": 1,
    "podiums": 2,
    "races": 2
  }
]
```

### Team Standings

```json
[
  {
    "position": 1,
    "teamId": "team-id",
    "teamName": "McLaren Formula 1 Team",
    "country": "United Kingdom",
    "engineSupplier": "Mercedes",
    "points": 70,
    "wins": 1,
    "podiums": 3,
    "races": 4,
    "drivers": 2
  }
]
```

### Erro padronizado

```json
{
  "statusCode": 409,
  "code": "RESOURCE_CONFLICT",
  "message": "Team already exists",
  "path": "/api/v1/teams",
  "timestamp": "2026-06-22T22:13:35.270Z"
}
```

---

## ⚙️ Como Executar

### Clonar o repositório

```bash
git clone https://github.com/omarkfrank/formula-one-fastify-api.git
```

```bash
cd formula-one-fastify-api
```

### Instalar dependências

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm run dev
```

A API ficará disponível em:

```txt
http://localhost:3333
```

### Rodar com dados de exemplo

```bash
npm run dev:seed
```

Esse comando inicia a API com equipes, pilotos, corridas, resultados e rankings prontos para demonstração.

---

## 🧪 Testes

O projeto possui testes automatizados de integração utilizando:

- `node:test`
- `node:assert`
- `app.inject()`

Executar testes:

```bash
npm test
```

Fluxo validado pelos testes:

- Health Check.
- Criação de equipe.
- Bloqueio de equipe duplicada.
- Criação de piloto.
- Criação de corrida.
- Registro de resultado.
- Cálculo automático de pontos.
- Classificação dos pilotos.
- Classificação das equipes.

---

## 📚 Swagger / OpenAPI

Com a API rodando, acesse:

```txt
http://localhost:3333/docs
```

Também estão disponíveis:

```txt
http://localhost:3333/docs/json
http://localhost:3333/docs/yaml
```

A documentação permite visualizar os contratos da API e testar os endpoints diretamente pelo navegador.

---

## 📮 Postman

O projeto possui collection e environment do Postman versionados.

Arquivos:

```txt
docs/postman/formula-one-fastify-api.postman_collection.json
docs/postman/formula-one-local.postman_environment.json
```

### Como usar

1. Abra o Postman.
2. Importe a collection.
3. Importe o environment.
4. Selecione `Formula One Local`.
5. Execute:

```bash
npm run dev:seed
```

6. Rode os requests da collection.

---

## 🌱 Seed de Desenvolvimento

O seed facilita a demonstração e os testes manuais da API.

Executar:

```bash
npm run dev:seed
```

Dados incluídos:

### Teams

- McLaren Formula 1 Team
- Scuderia Ferrari
- Oracle Red Bull Racing

### Drivers

- Lando Norris
- Oscar Piastri
- Charles Leclerc
- Lewis Hamilton
- Max Verstappen

### Races

- Brazilian Grand Prix
- Monaco Grand Prix

### Results

Resultados simulados para gerar automaticamente:

- Driver Standings.
- Team Standings.

---

## 📜 Scripts

| Script                 | Descrição                              |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Inicia a API sem dados iniciais        |
| `npm run dev:seed`     | Inicia a API com dados de demonstração |
| `npm run build`        | Compila o projeto TypeScript           |
| `npm start`            | Executa a versão compilada             |
| `npm run typecheck`    | Valida os tipos TypeScript             |
| `npm run lint`         | Executa análise estática               |
| `npm run format`       | Formata o código com Prettier          |
| `npm run format:check` | Verifica formatação                    |
| `npm test`             | Executa testes automatizados           |

---

## 🧾 Padrão de Erros

A API centraliza erros em um formato padronizado.

| Status | Código                  | Descrição                    |
| -----: | ----------------------- | ---------------------------- |
|    400 | `BAD_REQUEST`           | Requisição inválida          |
|    404 | `RESOURCE_NOT_FOUND`    | Recurso não encontrado       |
|    409 | `RESOURCE_CONFLICT`     | Conflito de regra de negócio |
|    500 | `INTERNAL_SERVER_ERROR` | Erro inesperado              |

Exemplo:

```json
{
  "statusCode": 404,
  "code": "RESOURCE_NOT_FOUND",
  "message": "Driver not found",
  "path": "/api/v1/race-results",
  "timestamp": "2026-06-22T22:13:35.270Z"
}
```

---

## 🧪 Estratégia de Testes

Os testes foram estruturados como testes de integração, validando a aplicação a partir da camada HTTP.

A API é testada com `app.inject()`, recurso que permite executar requisições diretamente na instância Fastify sem subir servidor real na porta `3333`.

Isso torna os testes:

- Mais rápidos.
- Mais estáveis.
- Independentes de porta local.
- Próximos do comportamento real da API.

---

## 🧰 Decisões Técnicas

As decisões técnicas deste projeto foram guiadas por documentação oficial das tecnologias utilizadas e por princípios consolidados de arquitetura de software, como **Clean Architecture**, **Clean Code** e organização RESTful de APIs.

### Por que Fastify?

O **Fastify** foi escolhido por ser um framework leve, performático e adequado para construção de APIs modernas em Node.js.

Além da performance, o framework oferece excelente suporte a:

- Validação de dados com schemas.
- Serialização de respostas.
- Organização por plugins.
- Tipagem com TypeScript.
- Integração com Swagger/OpenAPI.

Esses recursos ajudam a manter a API mais previsível, documentável e fácil de evoluir.

### Por que TypeScript?

O **TypeScript** foi utilizado para aumentar a segurança e a previsibilidade do código.

Em uma aplicação organizada em múltiplas camadas, a tipagem ajuda a definir contratos claros entre:

- Controllers.
- Use cases.
- Entidades.
- Repositórios.
- Schemas HTTP.

Isso reduz erros em tempo de desenvolvimento, melhora a manutenção e facilita futuras refatorações.

### Por que Clean Architecture?

A arquitetura do projeto foi inspirada em princípios de **Clean Architecture**, separando responsabilidades entre as camadas de HTTP, aplicação, domínio e infraestrutura.

Essa decisão permite que as regras de negócio fiquem isoladas de detalhes externos, como framework HTTP, banco de dados ou ferramentas de documentação.

Com isso, a aplicação se torna:

- Mais testável.
- Mais modular.
- Mais fácil de manter.
- Mais preparada para evolução futura.

### Por que Use Cases?

Os **use cases** foram utilizados para concentrar os fluxos de aplicação e as regras de orquestração.

Em vez de colocar regras diretamente nos controllers, cada ação importante da API possui um caso de uso específico, como:

- Criar equipe.
- Criar piloto.
- Criar corrida.
- Registrar resultado.
- Calcular classificação dos pilotos.
- Calcular classificação das equipes.

Isso mantém os controllers simples e melhora a separação de responsabilidades.

### Por que Repository Pattern?

O projeto utiliza contratos de repositórios para desacoplar a aplicação da forma como os dados são armazenados.

Os use cases dependem de interfaces, não de implementações concretas. Dessa forma, a aplicação pode trocar a persistência em memória por PostgreSQL, Prisma, MongoDB ou outro mecanismo sem alterar as regras de negócio.

### Por que repositórios in-memory?

A persistência em memória foi escolhida para manter o projeto simples, didático e focado na arquitetura.

Essa abordagem facilita:

- Execução local rápida.
- Testes automatizados.
- Demonstração do funcionamento da API.
- Evolução progressiva para banco de dados real.

Mesmo utilizando memória, a estrutura foi preparada para substituição futura por uma camada de persistência real.

### Por que Swagger/OpenAPI?

O Swagger/OpenAPI foi adicionado para tornar a API mais fácil de consumir, testar e documentar.

Com a documentação interativa, é possível visualizar endpoints, schemas, parâmetros e respostas diretamente pelo navegador.

Isso melhora a experiência de quem avalia ou consome o projeto.

### Por que Postman?

A collection do Postman foi incluída para facilitar testes manuais da API.

Ela permite executar fluxos completos como:

- Criar equipe.
- Criar piloto.
- Criar corrida.
- Registrar resultado.
- Consultar classificações.

Além disso, o environment local permite reutilizar variáveis como `baseUrl`, `teamId`, `driverId`, `raceId` e `raceResultId`.

### Por que testes automatizados?

Os testes automatizados foram adicionados para validar o fluxo principal da aplicação e garantir mais segurança durante futuras alterações.

A API é testada com `app.inject()`, permitindo executar requisições diretamente na instância Fastify, sem subir servidor real em uma porta local.

Isso torna os testes mais rápidos, estáveis e próximos do comportamento real da aplicação.

### Por que seed de desenvolvimento?

O seed de desenvolvimento foi criado para facilitar demonstrações e testes manuais.

Com o comando `npm run dev:seed`, a API sobe com dados prontos de equipes, pilotos, corridas e resultados, permitindo testar rapidamente os rankings e demais endpoints.

Essa decisão melhora a experiência de desenvolvimento e a apresentação do projeto no portfólio.

---

## 🚧 Possíveis Evoluções Futuras

- Persistência com PostgreSQL.
- Integração com Prisma ORM.
- Autenticação com JWT.
- Paginação e filtros.
- Docker.
- GitHub Actions.
- Cobertura de testes.
- Deploy em ambiente cloud.
- Separação de ambientes.
- Logs estruturados avançados.
- Migrations e seed com banco real.

---

## ✅ Status do Projeto

```txt
✔ API REST criada
✔ Arquitetura em camadas aplicada
✔ CRUD de equipes implementado
✔ CRUD de pilotos implementado
✔ CRUD de corridas implementado
✔ Resultados de corrida implementados
✔ Pontuação automática implementada
✔ Driver Standings implementado
✔ Team Standings implementado
✔ Swagger/OpenAPI configurado
✔ Postman collection adicionada
✔ Seed de desenvolvimento criado
✔ Testes automatizados adicionados
```

---

## 👨‍💻 Autor

Desenvolvido por **Mark Frank**.

Projeto criado para consolidar conhecimentos em Node.js, Fastify, TypeScript, Clean Architecture, APIs RESTful, testes automatizados e documentação profissional de projetos para portfólio.

---

## 📚 Referências e Fontes Consultadas

As principais decisões técnicas deste projeto foram baseadas em documentações oficiais e materiais de referência das tecnologias utilizadas.

### Node.js

- **Node.js Documentation — Test Runner**
  Referência utilizada para os testes automatizados com `node:test`.
  https://nodejs.org/api/test.html

### Fastify

- **Fastify Documentation — TypeScript**
  Referência utilizada para suporte e tipagem com TypeScript em aplicações Fastify.
  https://fastify.io/docs/latest/Reference/TypeScript/

- **Fastify Documentation — Validation and Serialization**
  Referência utilizada para criação de schemas, validação de payloads e serialização de respostas.
  https://fastify.io/docs/latest/Reference/Validation-and-Serialization/

- **Fastify — Official Website**
  Referência geral sobre proposta do framework, performance, plugins e uso de schemas.
  https://fastify.io/

### Swagger / OpenAPI

- **@fastify/swagger**
  Plugin utilizado para gerar documentação Swagger/OpenAPI a partir dos schemas das rotas.
  https://github.com/fastify/fastify-swagger

- **@fastify/swagger-ui**
  Plugin utilizado para disponibilizar a interface visual da documentação Swagger.
  https://github.com/fastify/fastify-swagger-ui

### TypeScript

- **TypeScript Documentation — TSConfig Reference**
  Referência utilizada para configuração do `tsconfig.json` e opções de compilação.
  https://www.typescriptlang.org/tsconfig/

- **TypeScript Handbook — What is a tsconfig.json**
  Referência complementar sobre o papel do arquivo `tsconfig.json` em projetos TypeScript.
  https://www.typescriptlang.org/docs/handbook/tsconfig-json.html

### Postman

- **Postman Documentation — Export Data**
  Referência utilizada para exportação de collections e environments em JSON.
  https://learning.postman.com/docs/getting-started/importing-and-exporting/exporting-data

- **Postman Documentation — Environments and Variables**
  Referência utilizada para organização de variáveis como `baseUrl`, `teamId`, `driverId`, `raceId` e `raceResultId`.
  https://learning.postman.com/docs/sending-requests/variables/managing-environments/

### GitHub / Mermaid

- **GitHub Docs — Creating Mermaid Diagrams**
  Referência utilizada para criação de diagramas Mermaid renderizados diretamente no README.
  https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams

- **Mermaid Documentation / Repository**
  Referência geral sobre a sintaxe e proposta dos diagramas Mermaid.
  https://github.com/mermaid-js/mermaid

### Arquitetura e Boas Práticas

- **Clean Architecture — Robert C. Martin**
  Referência conceitual para separação de responsabilidades, independência de frameworks e organização por camadas.

- **Clean Code — Robert C. Martin**
  Referência conceitual para legibilidade, responsabilidade única, clareza de nomes e manutenção de código.

- **REST Architectural Style — Roy Fielding**
  Referência conceitual para organização de APIs RESTful, recursos, métodos HTTP e comunicação cliente-servidor.

  ***

## 📄 Licença

Este projeto está sob a licença MIT.
