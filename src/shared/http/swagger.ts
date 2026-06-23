import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import type { FastifyInstance } from 'fastify';

// Registra a documentação OpenAPI/Swagger da aplicação.
//
// Separar essa configuração em um arquivo próprio mantém o app.ts limpo
// e respeita o princípio de responsabilidade única.
export const registerSwagger = async (app: FastifyInstance): Promise<void> => {
  // Este plugin gera o documento OpenAPI a partir dos schemas definidos nas rotas.
  // Como já criamos schemas em Teams, Drivers, Races, Race Results e Standings,
  // o Swagger consegue montar boa parte da documentação automaticamente.
  await app.register(fastifySwagger, {
    openapi: {
      openapi: '3.0.3',
      info: {
        title: 'Formula One Fastify API',
        description:
          'API RESTful de Fórmula 1 desenvolvida com Node.js, Fastify, TypeScript e arquitetura limpa.',
        version: '1.0.0',
      },
      servers: [
        {
          url: 'http://localhost:3333',
          description: 'Local development server',
        },
      ],
      tags: [
        {
          name: 'Health',
          description: 'Endpoint de verificação de saúde da API.',
        },
        {
          name: 'Teams',
          description: 'Operações relacionadas às equipes da Fórmula 1.',
        },
        {
          name: 'Drivers',
          description: 'Operações relacionadas aos pilotos.',
        },
        {
          name: 'Races',
          description: 'Operações relacionadas às corridas e GPs.',
        },
        {
          name: 'Race Results',
          description:
            'Registro de resultados de corrida com cálculo automático de pontos.',
        },
        {
          name: 'Standings',
          description: 'Classificações calculadas de pilotos e equipes.',
        },
      ],
    },
  });

  // Este plugin expõe a interface visual do Swagger no navegador.
  // A rota /docs será usada para acessar a documentação interativa da API.
  await app.register(fastifySwaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true,
    },
    theme: {
      title: 'Formula One Fastify API Docs',
    },
  });
};
