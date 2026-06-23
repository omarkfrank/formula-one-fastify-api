import { app } from './app.js';
import { seedDevelopmentData } from './shared/seed/seed-development-data.js';

const startServerWithSeed = async (): Promise<void> => {
  try {
    // Entrada alternativa da aplicação para desenvolvimento com dados prontos.
    // Primeiro carregamos os dados em memória.
    await seedDevelopmentData();

    // Depois subimos o servidor normalmente.
    await app.listen({
      port: 3333,
      host: '0.0.0.0',
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

startServerWithSeed();
